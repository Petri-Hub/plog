type TitledTextStrings = {
  title: string
  text: string
}

type ErrorStrings = {
  title: string
  heading: string
  description: string
  back: string
}

export type Strings = {
  header: {
    subtitle: string
    language: string
    theme: string
    about: string
    home: string
    menu: string
    close: string
  }
  footer: {
    tagline: string
    blog: string
    home: string
    about: string
    sitemap: string
    elsewhere: string
    portfolio: string
    built: string
    source: string
  }
  home: {
    title: string
    description: string
    note: string
    heading: string
    words: [string, ...string[]]
    subheading: string
    empty: string
    emptyNote: string
    emptyText: string
    draftStatus: string
    draftOne: string
    draftMany: string
    highlights: string
    highlightsNote: string
    recents: string
    recentsNote: string
    upcoming: string
    upcomingNote: string
  }
  upcoming: {
    analytics: TitledTextStrings
    newsletter: TitledTextStrings
    comments: TitledTextStrings
    decentPosts: TitledTextStrings
    done: string
    planned: string
    someday: string
  }
  errors: Record<404 | 500, ErrorStrings>
  search: {
    button: string
    label: string
    placeholder: string
    close: string
    recent: string
    matches: string
    resultOne: string
    resultMany: string
    empty: string
    emptyHint: string
    keyMove: string
    keyOpen: string
    keyClose: string
  }
  desk: {
    latencyTitle: string
    latencyWhy: string
    subnetsTitle: string
    portsTitle: string
    dnsBrowser: string
    synClient: string
    synServer: string
    dnsNote: string
    subnetMe: string
    synHi: string
    synAckHi: string
    ackYes: string
    draftOld: string
    draftOld2: string
    draftNew: string
    paletteTitle: string
    certTitle: string
    certIssued: string
    stampText: string
    regretsTitle: string
    regretsSpace: string
    crashLoop: string
    measureTitle: string
    measureNote: string
    estimateTitle: string
    estimateGuess: string
    estimateReal: string
    portsTemp: string
    haiku1: string
    haiku2: string
    statusTeapot: string
    todoTitle: string
    todoRss: string
    todoSitemap: string
    todoDark: string
    todoPost: string
    todoGrass: string
    bigONote: string
    receiptCoffee: string
    receiptTabs: string
    receiptQuickFix: string
    receiptTotal: string
    receiptBye: string
    blameAgo: string
    blameNote: string
    coffeeFig: string
    shipIt: string
    pmCause: string
    pmRows: string
    pmFoundBy: string
    pmFoundValue: string
    pmDowntime: string
    pmNote: string
    pmAction1: string
    pmAction2: string
    calWeekday: string
    calNote: string
  }
  code: {
    copy: string
    copied: string
    failed: string
  }
  post: {
    back: string
    minutes: string
    contents: string
    backToTop: string
    tldrTitle: string
    tldrText: string
    tldrPrompt: string
    newTab: string
    keepReading: string
    keepReadingNote: string
    comments: string
    commentsNote: string
    newer: string
    older: string
  }
  tags: {
    label: string
    note: string
    postOne: string
    postMany: string
  }
  tag: {
    title: string
    description: string
    back: string
    kicker: string
    countOne: string
    countMany: string
    others: string
  }
  about: {
    title: string
    description: string
    back: string
    kicker: string
    heading: string
    who: {
      title: string
      experience: string
      work: string
      linkedin: string
      company: string
      portfolio: string
    }
    likes: {
      title: string
      beforeEmphasis: string
      emphasis: string
      childhood: string
      software: string
      project: string
      tech: string
      repositories: string
    }
    topics: {
      title: string
      text: string
      link: string
    }
    things: {
      title: string
      coding: TitledTextStrings
      fomo: TitledTextStrings
    }
    ai: {
      title: string
      harness: string
      skills: string
      intro: string
      visuals: TitledTextStrings
      proofreading: TitledTextStrings
      polish: TitledTextStrings
    }
    thanks: TitledTextStrings
  }
  share: {
    byline: string
    homeHeadline: string
  }
  rss: {
    title: string
  }
}
