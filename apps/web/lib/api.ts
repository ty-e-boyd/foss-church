const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

type RequestOptions = {
  method?: "GET" | "POST" | "PATCH" | "DELETE";
  body?: unknown;
  headers?: Record<string, string>;
};

async function request<T>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<T> {
  const { method = "GET", body, headers = {} } = options;

  const config: RequestInit = {
    method,
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
    credentials: "include",
  };

  if (body) {
    config.body = JSON.stringify(body);
  }

  const response = await fetch(`${API_URL}${endpoint}`, config);

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error || `Request failed: ${response.statusText}`);
  }

  return response.json();
}

// Organizations
export const organizationsApi = {
  list: () => request<unknown[]>("/api/organizations"),
  get: (id: string) => request<unknown>(`/api/organizations/${id}`),
  getBySlug: (slug: string) =>
    request<unknown>(`/api/organizations/slug/${slug}`),
  create: (data: unknown) =>
    request<unknown>("/api/organizations", { method: "POST", body: data }),
  update: (id: string, data: unknown) =>
    request<unknown>(`/api/organizations/${id}`, { method: "PATCH", body: data }),
  delete: (id: string) =>
    request<{ success: boolean }>(`/api/organizations/${id}`, {
      method: "DELETE",
    }),
};

// People
export const peopleApi = {
  list: (params: { organizationId: string; [key: string]: string }) => {
    const searchParams = new URLSearchParams(params);
    return request<{ data: unknown[]; pagination: unknown }>(
      `/api/people?${searchParams}`
    );
  },
  get: (id: string) => request<unknown>(`/api/people/${id}`),
  create: (data: unknown) =>
    request<unknown>("/api/people", { method: "POST", body: data }),
  update: (id: string, data: unknown) =>
    request<unknown>(`/api/people/${id}`, { method: "PATCH", body: data }),
  delete: (id: string) =>
    request<{ success: boolean }>(`/api/people/${id}`, { method: "DELETE" }),
};

// Families
export const familiesApi = {
  list: (params: { organizationId: string; [key: string]: string }) => {
    const searchParams = new URLSearchParams(params);
    return request<{ data: unknown[]; pagination: unknown }>(
      `/api/families?${searchParams}`
    );
  },
  get: (id: string) => request<unknown>(`/api/families/${id}`),
  create: (data: unknown) =>
    request<unknown>("/api/families", { method: "POST", body: data }),
  update: (id: string, data: unknown) =>
    request<unknown>(`/api/families/${id}`, { method: "PATCH", body: data }),
  delete: (id: string) =>
    request<{ success: boolean }>(`/api/families/${id}`, { method: "DELETE" }),
  addMember: (familyId: string, data: unknown) =>
    request<unknown>(`/api/families/${familyId}/members`, {
      method: "POST",
      body: data,
    }),
  removeMember: (familyId: string, memberId: string) =>
    request<{ success: boolean }>(`/api/families/${familyId}/members/${memberId}`, {
      method: "DELETE",
    }),
};

// Groups
export const groupsApi = {
  list: (params: { organizationId: string; [key: string]: string }) => {
    const searchParams = new URLSearchParams(params);
    return request<{ data: unknown[]; pagination: unknown }>(
      `/api/groups?${searchParams}`
    );
  },
  get: (id: string) => request<unknown>(`/api/groups/${id}`),
  create: (data: unknown) =>
    request<unknown>("/api/groups", { method: "POST", body: data }),
  update: (id: string, data: unknown) =>
    request<unknown>(`/api/groups/${id}`, { method: "PATCH", body: data }),
  delete: (id: string) =>
    request<{ success: boolean }>(`/api/groups/${id}`, { method: "DELETE" }),
  addMember: (groupId: string, data: unknown) =>
    request<unknown>(`/api/groups/${groupId}/members`, {
      method: "POST",
      body: data,
    }),
  removeMember: (groupId: string, memberId: string) =>
    request<{ success: boolean }>(`/api/groups/${groupId}/members/${memberId}`, {
      method: "DELETE",
    }),
};
