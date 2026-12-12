import postsRoutes from "./posts.js";

export default (app) => {
  postsRoutes(app); // Просто вызываем, без register!
};