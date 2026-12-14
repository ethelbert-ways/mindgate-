export interface Session {
  user: {
    id: string;
    email: string;
  };
}

const sessions = new Map<string, Session>();

export const auth = {
  api: {
    getSession: async ({ headers }: { headers: Headers }): Promise<Session | null> => {
      const token = headers.get('cookie')?.match(/better-auth\.session-token=([^;]+)/)?.[1];
      if (!token) return null;
      const session = sessions.get(token);
      return session ?? null;
    },
    signIn: async () => null,
    signUp: async () => null,
    register: async () => null,
  },
};