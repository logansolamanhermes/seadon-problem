/**
 * Crowdfunding evidence: the Gale V2 campaign and its backer thread.
 *
 * Every quote below is copied from the public Kickstarter comment thread or the
 * public campaign page, with the comment permalink. Backer names are as they
 * appear publicly on Kickstarter.
 *
 * Testimony is attributed to its author. It is not an adjudicated finding.
 */

export const GALE_V2 = {
  campaign: 'Gale V2: Ultralight Adventure Jacket, Reinvented',
  url: 'https://www.kickstarter.com/projects/seadon/gale-v2-ultralight-adventure-jacket-reinvented',
  commentsUrl:
    'https://www.kickstarter.com/projects/seadon/gale-v2-ultralight-adventure-jacket-reinvented/comments',
  backers: 981,
  pledged: 101090,
  comments: 309,
  updates: 15,
  faqPromise:
    'Guaranteed delivery before Christmas or a full refund if we don’t make it. (This policy excludes backers who submit their surveys late and will be handled on a case-by-case basis to ensure fairness for everyone.)',
  statusUpdated: '11 December 2025',
  statusNow: 'Most rewards will be sent out by 15th Dec!'
} as const

/** The creator's own words, published on the campaign page on 27 Aug 2026. */
export const CREATOR_ADMISSION = {
  quote:
    'While most Gale V2 rewards were delivered successfully, we know we missed the mark for some backers.',
  signer: 'Carson, Founder, Seadon',
  update: 'Update #14, “Gale Storm Update + Our New Campaign Is Live”',
  date: '27 August 2026',
  url: 'https://www.kickstarter.com/projects/seadon/gale-v2-ultralight-adventure-jacket-reinvented/posts/4782284',
  /** the same update announces the next campaign — quoted verbatim */
  nextCampaign:
    'We’ve just launched our newest Kickstarter for the Traveler + SF100 Merino Long Sleeves. We’ve already paid the production deposit and production is underway'
} as const

export type BackerPost = {
  name: string
  when: string
  text: string
  url: string
  kind: 'undelivered' | 'unanswered' | 'defect' | 'sizing' | 'positive'
}

/** Public backer comments in the Gale V2 thread, quoted verbatim. */
export const BACKER_POSTS: BackerPost[] = [
  {
    name: 'Klaudia',
    when: '7 months ago',
    text: 'Backer #914 and still no jacket. Are there any updates? Last update was 2 months ago.',
    url: 'https://www.kickstarter.com/projects/seadon/gale-v2-ultralight-adventure-jacket-reinvented/comments',
    kind: 'undelivered'
  },
  {
    name: 'Klaudia',
    when: '6 months ago',
    text: 'I don’t understand why i have to write an E-Mail? You are reading my comments. I paid for the jacket. Just maybe... I don’t know...send it to me?!',
    url: 'https://www.kickstarter.com/projects/seadon/gale-v2-ultralight-adventure-jacket-reinvented/comments',
    kind: 'unanswered'
  },
  {
    name: 'Klaudia',
    when: '3 months ago',
    text: 'Never received my jacket. Thanks for the scam.',
    url: 'https://www.kickstarter.com/projects/seadon/gale-v2-ultralight-adventure-jacket-reinvented/comments',
    kind: 'undelivered'
  },
  {
    name: 'Alexander Michael Loo',
    when: '8 months ago',
    text: 'Just checking in and i have not received my rewards and add-ons. Backer #197',
    url: 'https://www.kickstarter.com/projects/seadon/gale-v2-ultralight-adventure-jacket-reinvented/comments',
    kind: 'undelivered'
  },
  {
    name: 'Cecil Law',
    when: '5 months ago',
    text: 'Hi there. Still waiting g for my jacket. Backer #846',
    url: 'https://www.kickstarter.com/projects/seadon/gale-v2-ultralight-adventure-jacket-reinvented/comments',
    kind: 'undelivered'
  },
  {
    name: 'Robert Spooner',
    when: '6 months ago',
    text: 'Still waiting for my jacket. Alternatively, an email address to cancel my order would be appreciated.',
    url: 'https://www.kickstarter.com/projects/seadon/gale-v2-ultralight-adventure-jacket-reinvented/comments',
    kind: 'unanswered'
  },
  {
    name: 'Israel Sanchez',
    when: '4 months ago',
    text: 'I’m guessing I’m never going to receive my Jacket. Oh well.',
    url: 'https://www.kickstarter.com/projects/seadon/gale-v2-ultralight-adventure-jacket-reinvented/comments',
    kind: 'undelivered'
  },
  {
    name: 'Jonathan Lauer',
    when: '7 months ago',
    text: 'Still no Jacket…',
    url: 'https://www.kickstarter.com/projects/seadon/gale-v2-ultralight-adventure-jacket-reinvented/comments',
    kind: 'undelivered'
  },
  {
    name: 'Werner Vogl',
    when: '9 months ago',
    text: 'Hi. Ich habe meine Jacke noch nicht bekommen. Bitte um Info! Danke  (translation: “I still have not received my jacket. Please advise.”)',
    url: 'https://www.kickstarter.com/projects/seadon/gale-v2-ultralight-adventure-jacket-reinvented/comments',
    kind: 'undelivered'
  },
  {
    name: 'Judith Butler',
    when: '9 months ago',
    text: 'I posted a month ago, and 28 days ago about the fact the jackets I ordered are not the right size for me (and as 1 x medium, and 1 x large, are exactly the same size as each other so something has gone wrong). I have heard nothing at all.',
    url: 'https://www.kickstarter.com/projects/seadon/gale-v2-ultralight-adventure-jacket-reinvented/comments',
    kind: 'sizing'
  },
  {
    name: 'Shawn Whiting',
    when: '6 months ago',
    text: 'Hi there - love my jacket but the stitching has started to come apart at the hood seam. What is the process for a warranty claim?',
    url: 'https://www.kickstarter.com/projects/seadon/gale-v2-ultralight-adventure-jacket-reinvented/comments',
    kind: 'defect'
  },
  {
    name: 'Daniel Rohrer',
    when: '8 months ago',
    text: 'Hi, These jackets run very small, I wouldn’t buy them again!',
    url: 'https://www.kickstarter.com/projects/seadon/gale-v2-ultralight-adventure-jacket-reinvented/comments',
    kind: 'sizing'
  }
] as const

/** The same thread contains satisfied backers. Included so the record is not one-sided. */
export const POSITIVE_POSTS: BackerPost[] = [
  {
    name: 'István Fekete',
    when: '11 months ago',
    text: 'Hi there, I got my jackets to Hungary. What a great craftsmanship! I absolutely love them! They fit well.',
    url: 'https://www.kickstarter.com/projects/seadon/gale-v2-ultralight-adventure-jacket-reinvented/comments',
    kind: 'positive'
  },
  {
    name: 'Aaron Dewey',
    when: '12 months ago',
    text: 'I received my two jackets today! One for me one for the wife. They are great!',
    url: 'https://www.kickstarter.com/projects/seadon/gale-v2-ultralight-adventure-jacket-reinvented/comments',
    kind: 'positive'
  },
  {
    name: 'Truong Vinh Tran',
    when: '8 months ago',
    text: 'had a good chance to test my jacket on my china trip: rough condition with 24-34 degree celsius and humidity >90% on a mountain trail walk. Im glad I had it with me!',
    url: 'https://www.kickstarter.com/projects/seadon/gale-v2-ultralight-adventure-jacket-reinvented/comments',
    kind: 'positive'
  }
] as const

/** Earliest Kicks tarter campaign of Seadon's whose thread was also read (context on durability). */
export const TEE_DURABILITY = {
  campaign: 'The Regenerative Tee 2.0',
  url: 'https://www.kickstarter.com/projects/seadon/the-regenerative-tee-20-ultralight-quick-dry-n-odo/comments',
  quotes: [
    {
      name: 'Sean Ahern',
      text: 'Durability of the shirt is a major downfall. The shirts pull if you look at them the wrong way.',
      when: 'over 6 years ago'
    },
    {
      name: 'Ian Brown',
      text: 'the durability is a major issue after such a short time. Thread pulls all over the shirt despite washing in individual laundry bags, and major pilling',
      when: 'about 7 years ago'
    },
    {
      name: 'Odie Matthews',
      text: 'Unfortunately I ordered 2 and then ordered 2 more on indiegogo and now only one is left. The other 3 have torn or ripped.',
      when: 'about 7 years ago'
    },
    {
      name: 'Kiyoshi Ukon',
      text: 'this cloth is so weak. It only lasted one day. A little pull from my rough skin can pull the string out and started to make a hole.',
      when: 'over 7 years ago'
    }
  ]
} as const

/** Kickstarter's own division of responsibility, quoted from its accountability page. */
export const KS_TERMS = {
  creatorResponsible:
    'It’s the project creator’s responsibility to complete their project and fulfill rewards, including if a project is delayed or fails. Projects on Kickstarter are not guaranteed.',
  noScreening:
    'Kickstarter does not investigate a creator’s ability to complete their project.',
  url: 'https://www.kickstarter.com/blog/accountability-on-kickstarter'
} as const