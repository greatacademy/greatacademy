import { MATH_KEYBOARD_LAYOUTS } from "@ga/design";
import { Clipboard, computed, safeAreaInsets, signal, View, WebView, type WebViewRef } from "nsh";

import { pageHtml } from "../lib/content.ts";
import { SITE_URL } from "../lib/rpc.ts";
import { colors, feel } from "../lib/ui.tsx";

// MathLive's keyboard and its fields talk in messages of this type, as they do across frames on the web.
const MESSAGE = "mathlive#virtual-keyboard-message";

/**
 * KEYBOARD_STAND_IN goes in a math field's page before MathLive loads. MathLive then takes it for the page's keyboard,
 * as a field in a frame takes the keyboard of the page around it, and the field's requests (show, hide, settings) go to
 * the app, which passes them to the keyboard at the bottom of the screen (MathKeyboard); what the keyboard answers comes
 * back as messages from the app. A key's command goes straight to the field, since MathLive's field hears its keyboard
 * only while it has focus, which a tap on the keyboard's web view takes away. Nothing here moves the focus itself: a
 * script's focus or blur in one web view while another has just been clicked mixes up the next click's press and
 * release on macOS. So the field's policy is manual (MathLive would blur and refocus it as the keyboard toggles), its
 * toggle acts on a whole click, and on a touch screen focusing the field shows the keyboard, as the auto policy does.
 * The field keeps its caret while the keyboard is used: a blur that only comes from the page losing the focus to the
 * keyboard's web view, while the keyboard is open, is one MathLive's field does not take (as while it moves the focus
 * itself). The toggle's tooltip is the system's (`title`): MathLive draws its own inside the page, which the small web
 * view cuts; the keyboard's tabs do the same. MathLive's keyboard draws its edit toolbar (undo, redo, cut, copy,
 * paste) only from a field in its own page, so the field's state is passed on to it, as the keyboard shows too (MathLive's
 * field sends it only while the keyboard is up); and since a page reaches the
 * clipboard only on its own user's press, cut, copy and paste go through the app's clipboard.
 */
export const KEYBOARD_STAND_IN = `<script>(function(){
var rect={x:0,y:0,width:0,height:0,top:0,right:0,bottom:0,left:0},shifted=false,listeners={};
function send(action,data){if(window.nsh)window.nsh.postMessage(JSON.stringify({kb:Object.assign({type:"${MESSAGE}",action:action},data||{})}))}
function emit(e){var set=listeners[e.type];if(set)set.forEach(function(l){typeof l==="function"?l(e):l.handleEvent(e)});return !e.defaultPrevented}
function state(){var f=document.querySelector("math-field"),mf=f&&f._mathfield;if(!mf)return;
send("update-toolbar",{value:mf.model.getValue(),selectionIsCollapsed:mf.model.selectionIsCollapsed,canUndo:mf.canUndo(),canRedo:mf.canRedo(),mode:mf.model.mode})}
function toggle(on,options){if(emit(new CustomEvent("before-virtual-keyboard-toggle",{detail:{visible:on},bubbles:true,cancelable:true,composed:true}))){send(on?"show":"hide",options);if(on)state();emit(new Event("virtual-keyboard-toggle"))}}
var keyboard={
getKeycap:function(){},setKeycap:function(keycap,value){send("update-setting",{setKeycap:{keycap:keycap,value:value}})},
set alphabeticLayout(v){send("update-setting",{alphabeticLayout:v})},set layouts(v){send("update-setting",{layouts:v})},
get normalizedLayouts(){return[]},set editToolbar(v){send("update-setting",{editToolbar:v})},set container(v){},
show:function(o){toggle(true,o)},hide:function(o){toggle(false,o)},get visible(){return rect.height>0},set visible(on){toggle(on)},
get isShifted(){return shifted},get boundingRect(){return rect},
executeCommand:function(command){send("execute-command",{command:command});return true},
updateToolbar:function(state){send("update-toolbar",state)},update:function(state){send("update-toolbar",state)},
connect:function(){send("connect")},disconnect:function(){send("disconnect")},
addEventListener:function(type,l){(listeners[type]=listeners[type]||new Set).add(l)},
removeEventListener:function(type,l){if(listeners[type])listeners[type].delete(l)},dispatchEvent:emit};
Object.defineProperty(window,"mathVirtualKeyboard",{get:function(){return keyboard},configurable:true});
function untip(){var f=document.querySelector("math-field"),r=f&&f.shadowRoot;if(!r)return;r.querySelectorAll("[data-tooltip]").forEach(function(el){el.title=el.getAttribute("data-tooltip");el.removeAttribute("data-tooltip")});
if(!r.gaTips){r.gaTips=new MutationObserver(untip);r.gaTips.observe(r,{subtree:true,childList:true,attributes:true,attributeFilter:["data-tooltip"]})}}
addEventListener("load",untip);
addEventListener("blur",function(){var f=document.querySelector("math-field"),mf=f&&f._mathfield;if(!mf||!keyboard.visible||document.hasFocus())return;
mf.focusBlurInProgress=true;setTimeout(function(){mf.focusBlurInProgress=false},0)},true);
function onToggle(e){var t=e.composedPath()[0];return !!(t&&t.closest&&t.closest("[part~=virtual-keyboard-toggle]"))}
["pointerdown","pointerup","mousedown","mouseup","touchstart","touchend"].forEach(function(t){addEventListener(t,function(e){if(onToggle(e))e.stopPropagation()},true)});
addEventListener("click",function(e){if(!onToggle(e))return;e.stopPropagation();e.preventDefault();keyboard.visible?keyboard.hide():keyboard.show({animate:true})},true);
addEventListener("focusin",function(e){if(e.target&&e.target.tagName==="MATH-FIELD"&&!keyboard.visible&&matchMedia("(pointer: coarse)").matches)keyboard.show({animate:true})});
addEventListener("message",function(e){
if(typeof e.data!=="string")return;var d;try{d=JSON.parse(e.data)}catch(_){return}
if(!d||d.type!=="${MESSAGE}")return;
if(d.action==="synchronize-proxy"||d.action==="geometry-changed"){rect=d.boundingRect||rect;shifted=!!d.isShifted;if(d.action==="geometry-changed")emit(new Event("geometrychange"));return}
var f=document.querySelector("math-field");if(!f)return;
if(d.action==="paste-text"){f.insert(d.text);return}
if(d.action==="execute-command"){var name=Array.isArray(d.command)?d.command[0]:d.command;
if(name==="copyToClipboard"||name==="cutToClipboard"){send("copy",{text:f.getValue(f.selection,"latex")});if(name==="cutToClipboard")f.executeCommand("deleteBackward");return}
if(name==="pasteFromClipboard"){send("paste");return}
if(Array.isArray(d.command))d.command.forEach(function(o){if(o&&typeof o==="object"&&"focus" in o)o.focus=false});
f.executeCommand(d.command)}
});
})();</script>`;

/** SLIDE_MS is how long the keyboard takes to slide up or away, as MathLive's does on the web. */
const SLIDE_MS = 280;

/** HIDE_MS is how long the keyboard's keys stay after it starts to slide away, the slide with a little to spare. */
const HIDE_MS = 320;

// The keyboard's page: MathLive's keyboard on its own, with the layers the web has too (MATH_KEYBOARD_LAYOUTS),
// speaking to the field through the app. Its keys come at once and
// stay until the app's view, told as the keyboard starts to hide, has slid away with them: the view slides, shadow and
// all, as the keyboard does on the web (apps/web/src/lib/keyboard.ts), since a web view is opaque on some platforms and
// a slide inside it would show an empty block first. Its height is its backdrop's, toolbar and bottom inset included:
// MathLive's bounding rect is only the keys' plate, and a web view that short cuts the toolbar off above the keys. The
// field's state (undo, redo, a selection) draws the edit toolbar, and may come before the keyboard is built, as it does
// on Android, so the last one is drawn again each time the keyboard shows.
const keyboardScript = `
if(typeof MathfieldElement==="undefined"){post({failed:true})}else{
MathfieldElement.fontsDirectory=null;MathfieldElement.soundsDirectory=null;
var bar=null,k=window.mathVirtualKeyboard,field={postMessage:function(d){post({kb:d})}};
k.targetOrigin="*";k.layouts=${JSON.stringify(MATH_KEYBOARD_LAYOUTS)};
function untip(){document.querySelectorAll(".ML__keyboard [data-tooltip]").forEach(function(el){el.title=el.getAttribute("data-tooltip");el.removeAttribute("data-tooltip")})}
new MutationObserver(untip).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:["data-tooltip"]});k.container=document.body;k.connectedMathfieldWindow=field;
var hide=k.hide.bind(k),show=k.show.bind(k);
function sliding(){return !!(k._element&&k._element.classList.contains("ga-hiding"))}
Object.defineProperty(k,"visible",{configurable:true,get:function(){return !!k._visible&&!sliding()},set:function(on){on?k.show():k.hide()}});
k.hide=function(){var el=k._element;if(!el||!k._visible)return hide();if(sliding())return;el.classList.add("ga-hiding");post({open:false});
setTimeout(function(){if(el.classList.contains("ga-hiding")){el.classList.remove("ga-hiding");hide()}},${HIDE_MS})};
k.show=function(){if(sliding()){k._element.classList.remove("ga-hiding");post({open:true})}else show()};
addEventListener("message",function(e){
if(typeof e.data!=="string")return;var d;try{d=JSON.parse(e.data)}catch(_){return}
if(!d||d.type!=="${MESSAGE}"||d.action==="disconnect")return;
if(d.action==="update-toolbar"){bar=d;k.update(d);return}
k.connectedMathfieldWindow=field;k.handleMessage(d,d.action==="execute-command"?window:field);
});
function tallness(){var b=k._element&&k._element.querySelector(".MLK__backdrop");return k.visible&&b?b.offsetHeight:k.boundingRect.height}
k.addEventListener("geometrychange",function(){post({keypad:tallness()})});
k.addEventListener("virtual-keyboard-toggle",function(){if(k.visible&&bar)k.update(bar);post({open:k.visible})});
}`;

// The keyboard's look: the app's colors, as the web gives them (apps/web/src/styles.css), since MathLive's own follow
// only the device's scheme; room for the screen's bottom inset; and on a touch screen
// no hover, which Android's web view leaves on whatever key comes under the last touch once a taller layer moves the
// keys, as abc does.
function keyboardStyle(c: Record<string, string>, bottom: number): string {
  return `html{--keyboard-accent-color:${c.accent};--keyboard-background:${c.page};--keyboard-border:${c.line};\
--keyboard-toolbar-text:${c.ink};--keyboard-horizontal-rule:1px solid ${c.line};--keycap-background:${c.surface};\
--keycap-background-hover:${c["accent-soft"]};--keycap-border:${c.line};--keycap-border-bottom:${c.line};--keycap-text:${c.ink};\
--keycap-secondary-background:${c.line};--keycap-secondary-background-hover:${c["accent-soft"]};--keycap-secondary-text:${c.ink};\
--variant-panel-background:${c.surface};--variant-keycap-text-active:${c["on-accent"]}}\
.ML__keyboard{--keyboard-padding-bottom:${bottom}px}\
@media (hover:none){html{--keycap-background-hover:${c.surface};--keycap-secondary-background-hover:${c.line};\
--keyboard-toolbar-background-hover:transparent}}`;
}

// The web view of the keyboard, the field that last used it, and what a field is told when the keyboard moves.
let keyboardView: WebViewRef | undefined;
let fieldView: WebViewRef | undefined;
let onMove: ((height: number) => void) | undefined;
const open = signal(false);
const height = signal(0);
// The keyboard's web view keeps its last height while it slides away, so that the slide stays in sight.
const tall = signal(300);
// The keyboard's web view is seen only while the keyboard is up or sliding away: a web view is opaque on some
// platforms, and would otherwise hide the step's actions under it while the keyboard is down.
const seen = signal(false);
let hiding: ReturnType<typeof setTimeout> | undefined;

/**
 * SHADOW is the shadow the keyboard casts up over the page, as MathLive's does on the web (0 -5px 6px at 8% black).
 * It is the app's own view's: the web view cannot cast it beyond its bounds, nor be clear above the keyboard.
 */
const SHADOW = [{ x: 0, y: -5, blur: 6, color: "#00000014" }];

function setOpen(on: boolean) {
  open.set(on);
  clearTimeout(hiding);
  if (on) seen.set(true);
  else hiding = setTimeout(() => seen.set(false), HIDE_MS);
}

/** mathKeyboardHeight is how much of the bottom of the screen the math keyboard covers, 0 while it is hidden. */
export const mathKeyboardHeight = computed(() => (open() ? height() : 0));

/**
 * connectMathKeyboard connects a math field to the keyboard; `moved` hears the keyboard's height while the field has it.
 * The field gives `attach` its web view and `relay` what its page sends for the keyboard (its copies and pastes go to
 * the app's clipboard), and calls `release` as it goes, which hides the keyboard if the field still has it.
 */
export function connectMathKeyboard(moved?: (height: number) => void) {
  let view: WebViewRef | undefined;
  return {
    attach(ref: WebViewRef) {
      view = ref;
    },
    relay(message: unknown) {
      const { action, text } = message as { action?: string; text?: string };
      if (action === "copy") {
        void Clipboard.writeText(text ?? "");
        return;
      }
      if (action === "paste") {
        Clipboard.readText().then(
          (pasted) => {
            if (pasted) view?.postMessage(JSON.stringify({ type: MESSAGE, action: "paste-text", text: pasted }));
          },
          () => {},
        );
        return;
      }
      fieldView = view;
      onMove = moved;
      keyboardView?.postMessage(JSON.stringify(message));
    },
    release() {
      if (fieldView !== view) return;
      keyboardView?.postMessage(JSON.stringify({ type: MESSAGE, action: "hide" }));
      fieldView = undefined;
      onMove = undefined;
    },
  };
}

/**
 * blurMathField takes the focus from the math field that has the keyboard, and hides the keyboard, as a click outside
 * the field does on the web: a tap on the app's own views does not reach the field's web view.
 */
export function blurMathField() {
  if (!fieldView) return;
  fieldView.postMessage(JSON.stringify({ blur: true }));
  keyboardView?.postMessage(JSON.stringify({ type: MESSAGE, action: "hide" }));
}

/**
 * MathKeyboard is MathLive's keyboard docked at the bottom of the screen, over what is there, as on the web: math
 * fields (MathField) open and close it, and its keys type into the field that opened it. It sits in its own web view,
 * so that it stays put while the page scrolls.
 */
export function MathKeyboard() {
  const insets = safeAreaInsets();
  const html = computed(() =>
    pageHtml("", colors(), {
      head: `<style>${keyboardStyle(colors(), insets().bottom)}</style><script src="${SITE_URL}/embed/mathlive.min.js"></script>`,
      script: keyboardScript,
    }),
  );
  return (
    <View
      style={{
        bottom: 0,
        boxShadow: SHADOW,
        height: tall(),
        left: 0,
        opacity: seen() ? 1 : 0,
        pointerEvents: open() ? "auto" : "none",
        position: "absolute",
        right: 0,
        // Below the screen, shadow included, while the keyboard is down.
        translate: [0, open() ? 0 : tall() + 12],
        transitionDuration: SLIDE_MS,
        transitionProperty: "transform",
        transitionTimingFunction: open() ? "cubic-bezier(0, 0, 0.2, 1)" : "cubic-bezier(0.4, 0, 1, 1)",
      }}
    >
      <WebView
        ref={(ref) => {
          keyboardView = ref;
        }}
        html={html()}
        baseUrl={`${SITE_URL}/`}
        scrollable={false}
        style={{ backgroundColor: "transparent", flex: 1 }}
        onMessage={({ data }) => {
          const message = JSON.parse(data) as { kb?: unknown; keypad?: number; open?: boolean };
          if (message.kb) {
            if ((message.kb as { action?: string }).action === "execute-command") feel.tap();
            fieldView?.postMessage(JSON.stringify(message.kb));
          }
          if (message.open !== undefined) setOpen(message.open);
          if (message.keypad !== undefined) {
            if (message.keypad > 0) tall.set(message.keypad);
            height.set(message.keypad);
            onMove?.(message.keypad);
          }
        }}
      />
    </View>
  );
}
