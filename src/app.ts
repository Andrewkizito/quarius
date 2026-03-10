import { ChatOllama } from "@langchain/ollama"
import z from "zod";
import { createAgent, tool } from "langchain"

const getWeather = tool(
  (input) => `It's always sunny in ${input.city}!`,
  {
    name: "get_weather",
    description: "Get the weather for a given city",
    schema: z.object({
      city: z.string().describe("The city to get the weather for"),
    }),
  }
);

const agent = createAgent({
  name: "weather_agent",
  tools: [getWeather],
  model: new ChatOllama({ model: "qwen2.5-coder", }),
  systemPrompt: "You are a helpful assistant that provides weather information.",
});


console.log(
  await agent.invoke({
    messages: [{ role: "user", content: "What's the weather in Tokyo?" }],
  })
);