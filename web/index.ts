import { serve } from "bun";
import indexPage from "./templates/index.html"
import runeScroll from "./templates/rune-scroll.html"
import Sqrl from "squirrelly"
import { generateProphecy, generateRuneSigil } from "./runebiz";
import type { OllamaCompletionResponse, UselessFact } from "./types";

const OLLAMA_URL = Bun.env.OLLAMA_URL || "http://localhost:11434"
const OLLAMA_MODEL = "llama3.2:latest"
const RANDOM_API_URL = "https://uselessfacts.jsph.pl/api/v2/facts/random"
const LOADER_GIF_URL = "https://c.tenor.com/oX2WaoDvkBEAAAAd/tenor.gif"
const IDLE_GIF_URL = "https://c.tenor.com/VVrTk5ABuiYAAAAd/tenor.gif"

const templates = {
    Index: Sqrl.compile(await Bun.file(indexPage.index).text()),
    RuneScroll: Sqrl.compile(await Bun.file(runeScroll.index).text())
}

const server = serve({
    port: 1234,
    routes: {
        "/": (_req) => {
            const html = templates.Index({}, Sqrl.defaultConfig)
            return new Response(html, {
                headers: { "Content-Type": "text/html" }
            })
        },
        "/rune-scrolls": {
            POST: async (req) => {
                const form = await req.formData()                
                const question = form.get("question")?.toString()!

                const randomFactResult = await fetch(RANDOM_API_URL)
                let highlyRelevantFact = "vikgin smash rarrhh.."
                try {
                    const jay = await randomFactResult.json() as UselessFact
                    highlyRelevantFact = jay.text || highlyRelevantFact
                } catch (_) {
                    // lolz
                }

                const prompt = `
                You are a dead-serious ancient Viking seer, but also hilarious.
                Using the question: "${question}"
                And this extremely important fact: "${highlyRelevantFact}"
                write a doomy, gloomy Yule prophecy with a funny slapstick punchline.

                Keep it under 8 sentences.
                End cleanly with a complete final line (no cliffhangers).
                Avoid politics.
                `;

                const oracleResponse = await fetch(`${OLLAMA_URL}/v1/completions`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        model: OLLAMA_MODEL,
                        prompt,
                        max_tokens: 500
                    })
                })

                const haha = await oracleResponse.json() as OllamaCompletionResponse

                const prophesy = haha?.choices.at(0)?.text ?? generateProphecy(question)
                const { runes, svg } = generateRuneSigil(question)

                const html = templates.RuneScroll({ prophesy, runes, svg }, Sqrl.defaultConfig)
                return new Response(html, {
                    headers: { "Content-Type": "text/html" }
                })
            }
        },
        "/loader.gif": {
            GET: async (_req) => {
                const gifresp = await fetch(LOADER_GIF_URL)
                const buf = await gifresp.arrayBuffer()
                return new Response(buf, {
                    headers: {
                        "Content-Type": "image/gif",
                        "Cache-Control": "public, max-age=31536000"
                    }
                })
            }
        },
        "/idle.gif": {
            GET: async () => {
                const gifresp = await fetch(IDLE_GIF_URL)
                const buf = await gifresp.arrayBuffer()
                return new Response(buf, {
                    headers: {
                        "Content-Type": "image/gif",
                        "Cache-Control": "public, max-age=31536000"
                    }
                })
            }
        }
    }
})

console.log(`
      ⚔️✨🎄 YE YULE ORACLE 🎄✨⚔️

           ▄██████████████▄
        ▄███▓▓▓▓▓▓▓▓▓▓▓▓███▄
      ▄██▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓██▄
     ██▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓██
    ██▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓██
    ██▓▓▓▓▓  🪓 THE ORACLE 🪓  ██
    ██▓▓▓▓▓  🔮 AWAITS YOU 🔮  ██
    ██▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓██
     ██▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓██
      ▀██▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓██▀
        ▀███▓▓▓▓▓▓▓▓▓▓▓▓███▀
           ▀██████████████▀

   ⚡ Ask your question, mortal! ⚡
   🎅 May your Yule be merry and
   🤖 your code never crash! 🎄

   Running at: %s
`, server.url);

