export interface IUser {
  _id: string
  first_name: string
  last_name: string
  email: string
  username: string
  phone_number: string
  country: string
  profile_picture: string
  onboarding: boolean
  xp: number
  coins: number
  following: string[]
  follower: string[]
  preferredLanguage: string
  rank: number
  status: string
  gender: string
}
