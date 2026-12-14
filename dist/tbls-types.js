"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.TblsSchema = exports.EnumSchema = exports.TableSchema = exports.ConstraintSchema = exports.ColumnSchema = void 0;
const z = __importStar(require("zod"));
exports.ColumnSchema = z.object({
    name: z.string(),
    type: z.string(),
    nullable: z.boolean().optional(),
    default: z.any().nullish(),
    comment: z.string().nullish(),
});
exports.ConstraintSchema = z.object({
    name: z.string(),
    type: z.string(),
    table: z.string(),
    columns: z.string().array(),
    referencedTable: z.string().nullish(),
    referencedColumns: z.string().array().nullish(),
    comment: z.string().nullish(),
});
exports.TableSchema = z.object({
    name: z.string(),
    type: z.string(),
    columns: exports.ColumnSchema.array(),
    constraints: exports.ConstraintSchema.array().nullish(),
    comment: z.string().nullish()
});
exports.EnumSchema = z.object({
    name: z.string(),
    values: z.string().array(),
});
exports.TblsSchema = z.object({
    name: z.string(),
    tables: exports.TableSchema.array(),
    enums: exports.EnumSchema.array().nullish(),
});
//# sourceMappingURL=tbls-types.js.map