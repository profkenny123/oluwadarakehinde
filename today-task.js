window.TODAY_TASK = {
  date: '2026-12-21',
  title: 'Share Peter Obi\u2019s Anambra & Enugu engagements and Oluwadara Kehinde\u2019s local agenda \u2014 26 days to election',
  desc: 'With 26 days to the 16 January 2027 election, today\u2019s task is to share the news of Peter Obi intensifying the NDC campaign in Anambra and Enugu, reiterating the commitment with Kwankwaso to unite and secure Nigeria while transforming the economy from consumption to production. Pair it with Oluwadara Kehinde (Akan)\u2019s people-centred agenda for Yewa North / Imeko-Afon: youth empowerment, agriculture and value addition, entrepreneurship, education and skills, accountable representation, and infrastructure and rural welfare. Engage friends and family. Get your PVC. A New Nigeria is Possible.',
  image: '/assets/candidate-profile.jpg',
  share: function () {
    var link = (typeof shareLink === 'function') ? shareLink() : (window.location.origin + '/');
    return [
      '26 DAYS TO ELECTION \u2014 OBI IN ANAMBRA & ENUGU + LOCAL AGENDA',
      '',
      'Peter Obi is engaging residents in Anambra and Enugu, reiterating the NDC commitment with Rabiu Kwankwaso to unite and secure Nigeria while moving from consumption to production.',
      '',
      'Pair the national vision with Oluwadara Kehinde (Akan)\u2019s local agenda for Yewa North / Imeko-Afon:',
      '\u2022 Youth Empowerment',
      '\u2022 Agriculture & Value Addition',
      '\u2022 Entrepreneurship & Small Business',
      '\u2022 Education & Skills',
      '\u2022 Accountable Representation',
      '\u2022 Infrastructure & Rural Welfare',
      '',
      'Homegrown. Experienced. Committed to people-centred representation.',
      '',
      'Get your PVC. Talk to friends and family. Vote Oluwadara Kehinde (Akan).',
      'OK is Okay. NDC is Okay. Nigeria will be Okay.',
      '',
      'See more: ' + link,
      '#OKisOkay #NDC2027 #YewaNorth #ImekoAfon #PeterObi #NewNigeria #26Days #OluwadaraKehinde'
    ].join('\n');
  }
};
