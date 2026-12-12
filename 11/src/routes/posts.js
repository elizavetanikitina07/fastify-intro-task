import _ from "lodash";
import generatePosts from "../utils.js";

export default (app) => {
  const posts = generatePosts();

  // BEGIN (write your solution here)
  app.get("/posts", (req, res) => {
    let { page = 1 } = req.query;
    
    
    page = Number(page);
    
    
    if (page < 1) {
      page = 1;
    }

    const perPage = 5;
    const start = (page - 1) * perPage;
    const end = start + perPage;

     
    const paginatedPosts = _.slice(posts, start, end);

    return res.view("src/views/posts/index", { 
      posts: paginatedPosts, 
      currentPage: page 
    });
  });

  
  app.get("/posts/:id", (req, res) => {
    const post = posts.find((p) => p.id === req.params.id);

    if (!post) {
      return res.status(404).send("Page not found");
    }

    return res.view("src/views/posts/show", { post });
  });
  // END
};
