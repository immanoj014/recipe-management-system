import api from "./api";

export const getRecipes = (filters) => {
  return api.get("/recipes", {
    params: filters,
  });
};
