import { GatsbyNode, Actions, CreatePagesArgs } from 'gatsby';
import path from 'path';

interface PropertyNode {
  id: string;
}

interface QueryResult {
  data?: {
    allWpProperty: {
      nodes: PropertyNode[];
    };
  };
  errors?: any;
}

export const createPages: GatsbyNode['createPages'] = async ({
  graphql,
  actions,
}: CreatePagesArgs): Promise<void> => {
  const { createPage }: Actions = actions;
  
  const result: QueryResult = await graphql(`
    query {
      allWpProperty {
        nodes {
          id
        }
      }
    }
  `);
  
  if (result.errors) {
    throw result.errors;
  }
  
  const properties: PropertyNode[] = result.data?.allWpProperty.nodes || [];
  
  properties.forEach((property: PropertyNode) => {
    createPage({
      path: `/property/${property.id}`,
      component: path.resolve('./src/templates/property.tsx'),
      context: {
        id: property.id,
      },
    });
  });
};