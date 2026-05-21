import { OJS_CONFIG } from "../../config/ojs";

// función base
export const getOjsUrl = (path: string): string => {
    return `${OJS_CONFIG.BASE_URL}${path}`;
};

// rutas específicas
export const getHome = (): string =>
    getOjsUrl(OJS_CONFIG.ROUTES.HOME);

export const getCurrentIssue = (): string =>
    getOjsUrl(OJS_CONFIG.ROUTES.CURRENT);

export const getArchive = (): string =>
    getOjsUrl(OJS_CONFIG.ROUTES.ARCHIVE);

export const getSubmissions = (): string =>
    getOjsUrl(OJS_CONFIG.ROUTES.SUBMISSIONS);

export const getAbout = (): string =>
    getOjsUrl(OJS_CONFIG.ROUTES.ABOUT);