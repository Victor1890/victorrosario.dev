# Routes compose independent modules

Code is grouped into domain modules, and a module never imports another module. When one page needs two domains, the route in `src/app/` combines them: `/` passes the latest posts into the profile's home page, and `/stats` passes writing numbers into the stats page. We accept slightly longer route files so that each module can be changed, tested or removed on its own. `pnpm run lint` enforces this.
