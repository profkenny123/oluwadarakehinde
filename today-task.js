window.TODAY_TASK = {
  date: '2026-12-22',
  title: 'Share the 25 Days to Election countdown graphic for Oluwadara Kehinde \u2014 engage friends and family',
  desc: 'With 25 days to the 16 January 2027 election, today\u2019s task is to share this special countdown graphic featuring Oluwadara Kehinde (Akan) and the NDC logo. Pair the national momentum of Peter Obi and Kwankwaso\u2019s market engagements with local people-centred representation for Yewa North / Imeko-Afon. Engage friends and family. Get your PVC. A New Nigeria is Possible.',
  image: '/assets/candidate-profile.jpg',
  share: function () {
    var link = (typeof shareLink === 'function') ? shareLink() : (window.location.origin + '/');
    return [
      '25 DAYS TO ELECTION \u2014 VOTE OLUWADARA KEHINDE (AKAN)',
      '',
      'Homegrown. Experienced. Committed to people-centred representation for Yewa North / Imeko-Afon.',
      '',
      'His agenda:',
      '\u2022 Youth Empowerment',
      '\u2022 Agriculture & Value Addition',
      '\u2022 Entrepreneurship & Small Business',
      '\u2022 Education & Skills',
      '\u2022 Accountable Representation',
      '\u2022 Infrastructure & Rural Welfare',
      '',
      'Pair with the national vision of competence and production under Peter Obi & Kwankwaso.',
      '',
      'Get your PVC. Talk to friends and family. Vote Oluwadara Kehinde (Akan).',
      'OK is Okay. NDC is Okay. Nigeria will be Okay.',
      '',
      'See more: ' + link,
      '#OKisOkay #NDC2027 #YewaNorth #ImekoAfon #PeterObi #NewNigeria #25Days #OluwadaraKehinde'
    ].join('\n');
  }
};
