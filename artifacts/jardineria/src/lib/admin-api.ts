const TOKEN_KEY = "sarria_admin_token";
const CERT_TOKEN_KEY = "sarria_cert_token";

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (t: string) => localStorage.setItem(TOKEN_KEY, t);
export const clearToken = () => localStorage.removeItem(TOKEN_KEY);

export const getCertToken = () => sessionStorage.getItem(CERT_TOKEN_KEY);
export const setCertToken = (t: string) => sessionStorage.setItem(CERT_TOKEN_KEY, t);
export const clearCertToken = () => sessionStorage.removeItem(CERT_TOKEN_KEY);

const base = () => (import.meta.env.BASE_URL ?? "/").replace(/\/$/, "");

async function req<T>(path: string, opts: RequestInit = {}): Promise<T> {
  const token = getToken();
  const res = await fetch(`${base()}/api/admin${path}`, {
    ...opts,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(opts.headers ?? {}),
    },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error((data as { error?: string }).error ?? `HTTP ${res.status}`);
  return data as T;
}

export const adminLogin = (username: string, password: string) =>
  req<{ token: string }>("/login", {
    method: "POST",
    body: JSON.stringify({ username, password }),
  });

export const adminLogout = () => req("/logout", { method: "POST" });
export const adminMe = () => req<{ ok: boolean; username: string; role: string }>("/me");

export const getSettings = () =>
  req<Array<{ key: string; value: string; label: string }>>("/settings");
export const updateSetting = (key: string, value: string) =>
  req(`/settings/${encodeURIComponent(key)}`, {
    method: "PUT",
    body: JSON.stringify({ value }),
  });

export const getAdminProjects = () => req<any[]>("/projects");
export const createProject = (d: any) =>
  req("/projects", { method: "POST", body: JSON.stringify(d) });
export const updateProject = (id: number, d: any) =>
  req(`/projects/${id}`, { method: "PUT", body: JSON.stringify(d) });
export const deleteProject = (id: number) =>
  req(`/projects/${id}`, { method: "DELETE" });

export const getAdminProducts = () => req<any[]>("/products");
export const createProduct = (d: any) =>
  req("/products", { method: "POST", body: JSON.stringify(d) });
export const updateProduct = (id: number, d: any) =>
  req(`/products/${id}`, { method: "PUT", body: JSON.stringify(d) });
export const deleteProduct = (id: number) =>
  req(`/products/${id}`, { method: "DELETE" });

export const getAdminQuotes = () => req<any[]>("/quotes");
export const updateQuoteStatus = (id: number, status: string) =>
  req(`/quotes/${id}/status`, { method: "PUT", body: JSON.stringify({ status }) });
export const deleteQuote = (id: number) => req(`/quotes/${id}`, { method: "DELETE" });

export const getAdminTestimonials = () => req<any[]>("/testimonials");
export const createTestimonial = (d: any) =>
  req("/testimonials", { method: "POST", body: JSON.stringify(d) });
export const updateTestimonial = (id: number, d: any) =>
  req(`/testimonials/${id}`, { method: "PUT", body: JSON.stringify(d) });
export const deleteTestimonial = (id: number) =>
  req(`/testimonials/${id}`, { method: "DELETE" });

export const unlockCertificates = (password: string) =>
  req<{ token: string }>("/certificates/unlock", {
    method: "POST",
    body: JSON.stringify({ password }),
  });

async function certReq<T>(path: string, opts: RequestInit = {}): Promise<T> {
  const token = getToken();
  const certToken = getCertToken();
  const res = await fetch(`${base()}/api/admin${path}`, {
    ...opts,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(certToken ? { "X-Cert-Token": certToken } : {}),
      ...(opts.headers ?? {}),
    },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error((data as { error?: string }).error ?? `HTTP ${res.status}`);
  return data as T;
}

export const getCertificates = () => certReq<any[]>("/certificates");
export const createCertificate = (d: any) =>
  certReq("/certificates", { method: "POST", body: JSON.stringify(d) });
export const deleteCertificate = (id: number) =>
  certReq(`/certificates/${id}`, { method: "DELETE" });

export const getAdminLandingPages = () => req<any[]>("/landing-pages");
export const createLandingPage = (d: any) =>
  req("/landing-pages", { method: "POST", body: JSON.stringify(d) });
export const updateLandingPage = (id: number, d: any) =>
  req(`/landing-pages/${id}`, { method: "PUT", body: JSON.stringify(d) });
export const deleteLandingPage = (id: number) =>
  req(`/landing-pages/${id}`, { method: "DELETE" });

export const getAdminLandingContacts = () => req<any[]>("/landing-contacts");
export const deleteLandingContact = (id: number) =>
  req(`/landing-contacts/${id}`, { method: "DELETE" });

export const getAdminPromoCodes = () => req<any[]>("/promo-codes");
export const createPromoCode = (d: any) =>
  req("/promo-codes", { method: "POST", body: JSON.stringify(d) });
export const updatePromoCode = (id: number, d: any) =>
  req(`/promo-codes/${id}`, { method: "PUT", body: JSON.stringify(d) });
export const deletePromoCode = (id: number) =>
  req(`/promo-codes/${id}`, { method: "DELETE" });

const publicBase = () => (import.meta.env.BASE_URL ?? "/").replace(/\/$/, "");
export const validatePromoCode = async (code: string) => {
  const res = await fetch(`${publicBase()}/api/promo-codes/validate/${encodeURIComponent(code)}`);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error((data as any).error ?? `HTTP ${res.status}`);
  return data as { id: number; code: string; type: string; value: number; description: string; minOrderAmount: number; appliesTo: string };
};
