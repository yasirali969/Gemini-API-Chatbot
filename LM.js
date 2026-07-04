import dotenv from "dotenv";
dotenv.config();
import { GoogleGenAI } from "@google/genai";
import readline from "node:readline/promises";
import  {stdin as input , stdout as output} from "node:process";
import { error } from "node:console";



const ai = new GoogleGenAI({}); // reads GEMINI_API_KEY from environment

let lastInteractionId=null;

async function chat(userMessage) {
    const response = await ai.interactions.create({
    model: "gemini-3.5-flash",
    input: userMessage,
    
    previous_interaction_id:lastInteractionId,
});

    lastInteractionId=response.id;
    return response.output_text;
}

async function main(){
    const rl=readline.createInterface({input , output});
    console.log("Chat started. Type 'exit' to quit\n");
    console.log("------------------------");

    while(true){
        const userMessage=await rl.question("You :");
        if(userMessage.trim().toLowerCase()=="exit") 
        break;

        try{
            const reply=await chat(userMessage);
            console.log("------------------------");
            console.log("Gemini:",reply,"\n");
            console.log("------------------------");

        }
        catch(err){
            console.error("Error talking to Gemini :",err.message);
        }
    }
    rl.close();

}

main();