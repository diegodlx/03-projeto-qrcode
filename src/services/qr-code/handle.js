import prompt from "prompt";
import qrcode from "qrcode-terminal";

async function handle(err, result) {
    if (err) {
        console.log(err);
        return;
    } else {
        qrcode.generate(result.link, { small: true });
    }
}

export default handle;