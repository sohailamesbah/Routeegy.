export interface IAllSubcategoriesResponse {
    results:  number;
    metadata: Metadata;
    data:     ISubCategory[];
}

export interface ISubCategory {
    _id:       string;
    name:      string;
    slug:      string;
    category:  string; 
    createdAt: string;
    updatedAt: string;
}

export interface Metadata {
    currentPage:   number;
    numberOfPages: number;
    limit:         number;
    nextPage:      number;
}