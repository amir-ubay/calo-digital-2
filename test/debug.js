import { notionAddData } from "../helper/notionAddData.js";
import fs from "fs";

const data = JSON.parse(fs.readFileSync("./data/scheduleSurabayaJakarta.json", "utf-8"));
await notionAddData(data);