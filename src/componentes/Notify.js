import Noty from "noty";

export default (text, type="success", timeout=3000) => {
  new Noty({
    text: text,
    type: type,
    timeout: timeout,
    theme: "bootstrap-v4",
    layout: 'topCenter'
  }).show();
}
// More options
// https://ned.im/noty/v2/options.html