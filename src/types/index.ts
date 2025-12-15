export type IPoll = {
  created_at: string;
  created_by: string;
  description: string | null;
  end_date: string;
  id: string;
  title: string;
  updated_at: string | null;
  users: {
    avatar_url: string | null;
    email: string | null;
    id: string;
    user_name: string | null;
  } | null;
};

export type IPollOption = {
  count: number;
  created_at: string;
  id: string;
  option: string;
  poll_id: string;
};

export type IPollLog = {
  created_at: string;
  id: string;
  option: string;
  poll_id: string;
  user_id: string;
};

export type IPollWithRelations = {
  created_at: string;
  created_by: string;
  description: string | null;
  end_date: string;
  id: string;
  title: string;
  updated_at: string | null;
  poll_option: IPollOption[];
  poll_log: IPollLog[];
};

export type IPolls = {
  created_at: string;
  created_by: string;
  description: string | null;
  end_date: string;
  id: string;
  title: string;
  updated_at: string | null;
  poll_option: {
    count: number;
    created_at: string;
    id: string;
    option: string;
    poll_id: string;
  }[];
}[];

export type SiteConfig = {
  name: string;
  description: string;
  url: string;
  links: {
    github: string;
  };
};
