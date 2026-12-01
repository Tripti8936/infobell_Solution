import { gql, type TypedDocumentNode } from "@apollo/client";

// ---- Types (mirror server/src/graphql/typeDefs.ts) ----

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string | null;
  createdAt: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  image: string;
}

export interface Category {
  id: string;
  title: string;
  products: Product[];
}

export interface ProductItem {
  id: string;
  name: string;
  brand: string;
  image: string;
  price: string;
  rating: number;
  features: string[];
}

export interface ProductPage {
  slug: string;
  title: string;
  description: string;
  items: ProductItem[];
}

export interface Brand {
  id: string;
  name: string;
  logo: string;
}

export type BrandSection = "service" | "trusted";

export interface SignupInput {
  name: string;
  email: string;
  phone: string;
  company?: string | null;
  password: string;
}

export interface ContactInput {
  name: string;
  phone: string;
  email: string;
  message: string;
}

// ---- Fragments ----

const USER_FIELDS = gql`
  fragment UserFields on User {
    id
    name
    email
    phone
    company
    createdAt
  }
`;

// ---- Queries ----

export const ME_QUERY: TypedDocumentNode<{ me: User | null }, Record<string, never>> = gql`
  ${USER_FIELDS}
  query Me {
    me {
      ...UserFields
    }
  }
`;

export const CATEGORIES_QUERY: TypedDocumentNode<{ categories: Category[] }, Record<string, never>> = gql`
  query Categories {
    categories {
      id
      title
      products {
        id
        slug
        name
        image
      }
    }
  }
`;

export const PRODUCT_PAGE_QUERY: TypedDocumentNode<{ productPage: ProductPage }, { slug: string }> = gql`
  query ProductPage($slug: String!) {
    productPage(slug: $slug) {
      slug
      title
      description
      items {
        id
        name
        brand
        image
        price
        rating
        features
      }
    }
  }
`;

export const BRANDS_QUERY: TypedDocumentNode<{ brands: Brand[] }, { section: BrandSection }> = gql`
  query Brands($section: BrandSection!) {
    brands(section: $section) {
      id
      name
      logo
    }
  }
`;

// ---- Mutations ----

export const LOGIN_MUTATION: TypedDocumentNode<{ login: { user: User } }, { email: string; password: string }> = gql`
  ${USER_FIELDS}
  mutation Login($email: String!, $password: String!) {
    login(email: $email, password: $password) {
      user {
        ...UserFields
      }
    }
  }
`;

export const SIGNUP_MUTATION: TypedDocumentNode<{ signup: { user: User } }, { input: SignupInput }> = gql`
  ${USER_FIELDS}
  mutation Signup($input: SignupInput!) {
    signup(input: $input) {
      user {
        ...UserFields
      }
    }
  }
`;

export const LOGOUT_MUTATION: TypedDocumentNode<{ logout: boolean }, Record<string, never>> = gql`
  mutation Logout {
    logout
  }
`;

export const SUBMIT_CONTACT_MUTATION: TypedDocumentNode<{ submitContact: boolean }, { input: ContactInput }> = gql`
  mutation SubmitContact($input: ContactInput!) {
    submitContact(input: $input)
  }
`;
