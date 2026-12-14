import * as z from "zod";
import { GeneratorOptsSchema } from "./generator-options";
import { Logger } from "./logger";
export declare class FileRemover {
    private opts;
    private writtenFiles;
    private logger;
    constructor(opts: z.output<typeof GeneratorOptsSchema>, writtenFiles: Set<string>, logger: Logger);
    removeExtraneousFiles(): Promise<void>;
}
