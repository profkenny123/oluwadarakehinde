window.TODAY_TASK = {
  date: '2026-12-17',
  title: 'Obi in Ughelli: Heal Nigeria — Jobs, Security & Free Education — 30 days to election',
  desc: 'With 30 days to the 16 January 2027 election, today\u2019s task is to share Peter Obi\u2019s message from the Ughelli, Delta State flag-off rally: we will heal Nigeria by creating jobs, securing the nation, providing free and compulsory basic education, moving from consumption to production, and fighting corruption. Pair this national vision with Oluwadara Kehinde (Akan)\u2019s people-centred agenda for Yewa North / Imeko-Afon. Engage friends and family. Get your PVC. A New Nigeria is Possible.',
  image: '/assets/candidate-profile.jpg',
  share: function () {
    var link = (typeof shareLink === 'function') ? shareLink() : (window.location.origin + '/');
    return [
      '30 DAYS TO ELECTION — OBI IN UGHELLI: HEAL NIGERIA',
      '',
      'Peter Obi at the Ughelli rally: Every Nigerian is hungry. We will heal Nigeria. Move from consumption to production so our people can have jobs. Free and compulsory basic education. Fight corruption and insecurity. Voting Kwankwaso and me means voting to repair this country.',
      'Read: https://thenationonlineng.net/obi-i-will-heal-nigeria/',
      '',
      'Pair the national vision with Oluwadara Kehinde (Akan)\u2019s people-centred agenda for Yewa North / Imeko-Afon:',
      '\u2022 Youth Empowerment',
      '\u2022 Agriculture & Value Addition',
      '\u2022 Education & Skills',
      '\u2022 Entrepreneurship & Small Business',
      '\u2022 Accountable Representation',
      '\u2022 Infrastructure & Rural Welfare',
      '',
      'Get your PVC. Talk to friends and family. Vote Oluwadara Kehinde (Akan).',
      'OK is Okay. NDC is Okay. Nigeria will be Okay.',
      '',
      'Join and share: ' + link,
      '#OKisOkay #NDC2027 #YewaNorth #ImekoAfon #PeterObi #NewNigeria #30Days #Ughelli #HealNigeria'
    ].join('\n');
  }
};
