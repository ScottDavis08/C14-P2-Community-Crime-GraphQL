type Community {
  id: ID!
  name: String!
  sector: String
  boundary: GeoJSON
  totalCrimes: Int
}

type CrimeRecord {
  id: ID!
  community: String!
  category: String!
  crimeCount: Int!
  year: Int!
  month: Int!
}