import prompt from "prompt";
import promptSchemaQrcode from "../../prompts/prompt-schema-qrcode.js";
import handle from "./handle.js"

async function generateQRCode() {
    prompt.start();
    prompt.get(promptSchemaQrcode, handle);
};

export default generateQRCode;