import { Plugin } from "obsidian";
import modelBase64 from "../models/bge-micro-v2.onnx";

export const embeddedModel = modelBase64;

export default class AutolinkPlugin extends Plugin {}
