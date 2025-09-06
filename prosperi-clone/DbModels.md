## Database Models Structure

### List of Models:

<hr>

- ## Digets: 
#### This collection contains data of news/digests

    _id: MongoID
    provider_id: string
    title: string
    author: string
    image: string
    url: string
    date: string

- ## Visitors: 
#### This collection contains data of visitors

    _id: MongoID
    channel: "Facebook|Tiktok|Google|Spotify|Pinterest|..." 
    country: string
    city: string
    time_zone: string
    latitude: string
    longitude: string
    visite_datetime: DateTime

- ## Broker_link_visitors: 
#### This collection contains data of users who clicked the broker link

    _id: MongoID
    user_id: string
    click_count: number
    last_click_time: DateTime
