window.TODAY_TASK = {
  date: '2026-12-24',
  title: 'Merry Christmas from Oluwadara Kehinde (Akan) — share the festive message and 23 Days to a New Nigeria',
  desc: 'With 23 days to the 16 January 2027 election, today’s task is a Christmas greeting. Oluwadara Kehinde (Akan) wishes all supporters, teachers, farmers, traders, youth and families in Yewa North / Imeko-Afon and across Nigeria a joyful Christmas. Pair the season of hope with his people-centred agenda and the national NDC vision of competence, production, security and unity led by Peter Obi and Rabiu Kwankwaso. Engage friends and family. Get your PVC. A New Nigeria is Possible.',
  image: '/assets/candidate-profile.jpg',
  share: function () {
    var link = (typeof shareLink === 'function') ? shareLink() : (window.location.origin + '/');
    return [
      'MERRY CHRISTMAS — 23 DAYS TO A NEW NIGERIA',
      '',
      'Oluwadara Kehinde (Akan) wishes you and your family a joyful, peaceful Christmas.',
      '',
      'Teachers, farmers, traders, artisans, students and every hardworking person in Yewa North / Imeko-Afon — you are the reason we keep going. From our mothers to our tutors, hope is alive.',
      '',
      'Pair this season of goodwill with the people-centred agenda:',
      '• Youth Empowerment',
      '• Agriculture & Value Addition',
      '• Entrepreneurship & Small Business',
      '• Education & Skills',
      '• Accountable Representation',
      '• Infrastructure & Rural Welfare',
      '',
      'Nationally, Peter Obi and Kwankwaso continue the message of unity, security and production. 23 days to 16 January 2027.',
      '',
      'Get your PVC. Talk to friends and family. Vote Oluwadara Kehinde (Akan).',
      'OK is Okay. NDC is Okay. Nigeria will be Okay.',
      '',
      'See more: ' + link,
      '#OKisOkay #NDC2027 #YewaNorth #ImekoAfon #PeterObi #NewNigeria #23Days #MerryChristmas #OluwadaraKehinde'
    ].join('\n');
  }
};
