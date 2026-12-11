export type GetterOptions = {
  appId: string;
  backendHost: string;
  nextAuthUrl: string;
};

export type BackendAuthResponse = {
  data: {
    accessToken: string;
    user: {
      id: string;
      name: string;
      email: string;
      phone: string | null;
      isActive: boolean;
    };
  };
};
