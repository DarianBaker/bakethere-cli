import type { RegistryComponent } from "../types";
import { button } from "./components/button";
import { buttonGroup } from "./components/button-group";
import { input } from "./components/input";
import { label } from "./components/label";
import { checkbox } from "./components/checkbox";
import { toggle } from "./components/toggle";
import { text } from "./components/text";
import { textarea } from "./components/textarea";
import { radio } from "./components/radio";
import { slider } from "./components/slider";
import { select } from "./components/select";
import { card } from "./components/card";
import { badge } from "./components/badge";
import { avatar } from "./components/avatar";
import { separator } from "./components/separator";
import { skeleton } from "./components/skeleton";
import { stat } from "./components/stat";
import { empty } from "./components/empty";
import { alert } from "./components/alert";
import { progress } from "./components/progress";
import { dialog } from "./components/dialog";
import { tooltip } from "./components/tooltip";
import { toast } from "./components/toast";
import { popover } from "./components/popover";
import { dropdownMenu } from "./components/dropdown-menu";
import { tabs } from "./components/tabs";
import { accordion } from "./components/accordion";
import { breadcrumb } from "./components/breadcrumb";
import { table } from "./components/table";
import { sidebar } from "./components/sidebar";
import { header } from "./components/header";

export const registry: Record<string, RegistryComponent> = {
  button,
  "button-group": buttonGroup,
  input,
  label,
  checkbox,
  toggle,
  text,
  textarea,
  radio,
  slider,
  select,
  card,
  badge,
  avatar,
  separator,
  skeleton,
  stat,
  empty,
  alert,
  progress,
  dialog,
  tooltip,
  toast,
  popover,
  "dropdown-menu": dropdownMenu,
  tabs,
  accordion,
  breadcrumb,
  table,
  sidebar,
  header,
};

export const categories: Record<string, string[]> = {
  primitives: ["button", "button-group", "input", "label", "checkbox", "toggle", "text", "textarea", "radio", "slider", "select"],
  display:    ["card", "badge", "avatar", "separator", "skeleton", "stat", "empty", "alert", "progress"],
  overlay:    ["dialog", "tooltip", "toast", "popover"],
  navigation: ["dropdown-menu", "tabs", "accordion", "breadcrumb"],
  data:       ["table"],
  layout:     ["sidebar", "header"],
};
