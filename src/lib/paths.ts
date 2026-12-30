export const slug = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
export const projectPath = (title: string) => "/projects/" + slug(title);
export const servicePath = (title: string) => "/expertise/" + slug(title);
export const sectorPath = (title: string) => "/sectors/" + slug(title);
export const articlePath = (title: string) => "/journal/" + slug(title);

export const routeGroup = (path: string) => path.split("/")[1] || "home";
