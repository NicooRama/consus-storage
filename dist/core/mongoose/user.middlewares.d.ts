export declare const queryByUserId: (req: any, res: any, next: any) => void;
export declare const havePermissions: (model: any, paramIdKey?: string, dbIdKey?: string) => (req: any, res: any, next: any) => Promise<void>;
export declare const insertUserIdToBody: (req: any, res: any, next: any) => void;
