export type MenuItem = {
  label: string;
  path: string;
  subMenu?: { label: string; path: string }[];
};