import permittedCharacters from "./utils/permitted-characters.js";

let password = "";

async function handle() {
    
        let chars = await permittedCharacters();

        for (let i = 0; i < process.env.PASSWORD_LENGTH; i++) {
            
            const index = Math.floor(Math.random() * chars.length);
            console.log("LETRA: ", chars[index]);
            password += chars[index];
        };

        return password;
}

export default handle;