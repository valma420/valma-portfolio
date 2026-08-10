import "server-only";

import { cache } from "react";
import { readPortfolioProjects } from "./loader-core";

export const getPortfolioProjects = cache(async () => readPortfolioProjects());
