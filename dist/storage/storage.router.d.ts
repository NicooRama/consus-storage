import { Router } from "express";
import { StorageService } from "./storage.interface";
export declare const storageRouter: (storageService: StorageService) => Router;
