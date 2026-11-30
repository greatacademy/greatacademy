import { Autocomplete } from "@base-ui/react/autocomplete";
import type { CatalogModel, CatalogProvider, Provider } from "@ga/proto/admin/v1/admin_pb";
import { useQuery } from "@tanstack/react-query";
import { useId } from "react";

import { field } from "../components/AuthForm.tsx";
import { Chevron } from "../components/SelectField.tsx";
import { menuItem, menuPopup } from "../components/ui.tsx";

import { admin } from "./rpc.ts";

/** useCatalog reads the named vendors of pi-ai's catalog once per visit; they change only with a new release. */
export function useCatalog() {
  return useQuery({ queryKey: ["catalog"], queryFn: () => admin.listCatalog({}), staleTime: Number.POSITIVE_INFINITY });
}

/** catalogModels are the catalog's models of a configured vendor, empty for one set up by hand. */
export function catalogModels(
  catalog: readonly CatalogProvider[] | undefined,
  providers: readonly Provider[],
  providerId: string,
): readonly CatalogModel[] {
  const id = providers.find((p) => p.id === providerId)?.catalog;
  return (id && catalog?.find((c) => c.id === id)?.models) || [];
}

/** useRouteChoices reads what a route may name: the judges and tutors with their prompt versions and items, and the speech languages. */
export function useRouteChoices() {
  return useQuery({ queryKey: ["admin", "route-choices"], queryFn: () => admin.listRouteChoices({}), staleTime: 0 });
}

/** modelLabel is how a model of the catalog is listed: its name and id, or the id alone when they are the same. */
function modelLabel(m: CatalogModel): string {
  return m.name && m.name !== m.id ? `${m.name} · ${m.id}` : m.id;
}

/** matchesModel tells whether every word of a query is found in a model's name or id, ignoring case. */
export function matchesModel(m: CatalogModel, query: string): boolean {
  const haystack = `${m.name} ${m.id}`.toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .every((word) => haystack.includes(word));
}

/**
 * ModelField takes a vendor's model, sent as `model`: typing searches the vendor's models in the catalog by name and id,
 * and picking one fills in its id, while a name the catalog does not list is kept as typed. A vendor set up by hand has
 * no list, so its field takes the name alone. Give it a `key` of the vendor so that a new vendor starts it afresh.
 */
export function ModelField(props: {
  label: string;
  placeholder: string;
  /** emptyLabel says that no model of the catalog matches, and that the name typed is used as it is. */
  emptyLabel: string;
  models: readonly CatalogModel[];
  value: string;
  onChange: (id: string) => void;
  disabled?: boolean;
}) {
  const { models, value, onChange, disabled } = props;
  const id = useId();
  return (
    <div className="space-y-1.5 text-sm font-medium">
      <label htmlFor={id} className="block">
        {props.label}
      </label>
      <Autocomplete.Root
        items={models}
        value={value}
        onValueChange={(v) => onChange(v.trim())}
        itemToStringValue={(m) => m.id}
        filter={(m, query) => matchesModel(m, query)}
        openOnInputClick
        disabled={disabled}
      >
        <div className="relative">
          <Autocomplete.Input
            id={id}
            name="model"
            required
            readOnly={disabled}
            placeholder={models.length > 0 ? props.placeholder : undefined}
            autoComplete="off"
            spellCheck={false}
            className={`${field} font-normal ${models.length > 0 ? "pr-8" : ""}`}
          />
          {models.length > 0 && <Chevron />}
        </div>
        {models.length > 0 && (
          <Autocomplete.Portal>
            <Autocomplete.Positioner side="bottom" align="start" sideOffset={4} className="z-30">
              <Autocomplete.Popup className={`${menuPopup} !max-h-72 w-[var(--anchor-width)]`}>
                <Autocomplete.Empty className="px-3 py-2 text-muted empty:hidden">{props.emptyLabel}</Autocomplete.Empty>
                <Autocomplete.List>
                  {(m: CatalogModel) => (
                    <Autocomplete.Item key={m.id} value={m} className={menuItem}>
                      {modelLabel(m)}
                    </Autocomplete.Item>
                  )}
                </Autocomplete.List>
              </Autocomplete.Popup>
            </Autocomplete.Positioner>
          </Autocomplete.Portal>
        )}
      </Autocomplete.Root>
    </div>
  );
}
