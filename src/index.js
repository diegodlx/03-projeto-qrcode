import prompt from "prompt";
import { promptSchemaMain } from "./prompts/prompt-schema-main.js";
import generateQRCode from "./services/qr-code/create.js";
import generatePassword from "./services/password/create.js";

async function main() {
    prompt.start();
    prompt.get(promptSchemaMain, function (err, result) {

        if (err) {
            console.log(err);
        } else if (result.option == 1) {
            generateQRCode();
        } else if (result.option == 2) {
            generatePassword();
        }
    
});
};

main();