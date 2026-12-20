window.TODAY_TASK = {
  date: '2026-12-20',
  title: 'Promote Oluwadara Kehinde\u2019s people-centred agenda \u2014 27 days to election',
  desc: 'With 27 days to the 16 January 2027 election, today\u2019s task is to share a message promoting Oluwadara Kehinde (Akan)\u2019s candidacy and people-centred agenda for Yewa North / Imeko-Afon. Engage friends and family on youth empowerment, agriculture, education, skills, accountable representation and rural welfare. Pair it with the national NDC vision of a New Nigeria. Get your PVC. A New Nigeria is Possible.',
  image: '/assets/candidate-profile.jpg',
  share: function () {
    var link = (typeof shareLink === 'function') ? shareLink() : (window.location.origin + '/');
    return [
      '27 DAYS TO ELECTION \u2014 SUPPORT OLUWADARA KEHINDE (AKAN)',
      '',
      'Oluwadara Kehinde (Akan) is the NDC candidate for Yewa North/Imeko-Afon Federal Constituency 2027.',
      'Homegrown. Experienced. Committed to people-centred representation.',
      '',
      'His agenda for our constituency:',
      '\u2022 Youth Empowerment',
      '\u2022 Agriculture & Value Addition',
      '\u2022 Entrepreneurship & Small Business',
      '\u2022 Education & Skills',
      '\u2022 Accountable Representation',
      '\u2022 Infrastructure & Rural Welfare',
      '',
      'Pair the local agenda with Peter Obi and the NDC national vision: A New and Productive Nigeria Is Possible, and Nigeria Will Be OK.',
      '',
      'Get your PVC. Talk to friends and family. Vote Oluwadara Kehinde (Akan).',
      'OK is Okay. NDC is Okay. Nigeria will be Okay.',
      '',
      'Join and share: ' + link,
      '#OKisOkay #NDC2027 #YewaNorth #ImekoAfon #PeterObi #NewNigeria #27Days #OluwadaraKehinde'
    ].join('\n');
  }
};
