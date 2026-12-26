window.TODAY_TASK = {
  date: '2026-12-26',
  title: '21 Days to Election: Share Peter Obi’s Kano Pledge — From Consumption to Production. Oluwadara Kehinde (Akan) for Yewa North/Imeko-Afon',
  desc: 'Today, 26 December 2026, with 21 days until the 16 January 2027 election. Peter Obi, while in Kano with Kwankwaso, pledged to lift Nigerians out of poverty, revive dead factories in places like Bompai and Sharada, support small businesses and move Nigeria from consumption to production. Pair this national vision with Oluwadara Kehinde (Akan)’s people-centred agenda for Yewa North / Imeko-Afon: youth empowerment, agriculture & value addition, entrepreneurship, education & skills, accountable representation and rural welfare. Share with friends and family. Get your PVC. A New and Productive Nigeria is Possible.',
  image: '/assets/candidate-profile.jpg',
  share: function () {
    var link = (typeof shareLink === 'function') ? shareLink() : (window.location.origin + '/news');
    return [
      '21 DAYS TO ELECTION — FROM CONSUMPTION TO PRODUCTION',
      '',
      'Peter Obi in Kano: We will lift Nigerians out of poverty, revive industries, support small businesses and create jobs for our youth.',
      '',
      '“We want to move Nigeria from consumption to production. We will support small businesses. We must bring those factories back.”',
      '',
      'Locally, vote Oluwadara Kehinde (Akan) for Yewa North / Imeko-Afon:',
      '• Youth Empowerment',
      '• Agriculture & Value Addition',
      '• Entrepreneurship & Small Business',
      '• Education & Skills',
      '• Accountable Representation',
      '• Infrastructure & Rural Welfare',
      '',
      '21 days to 16 January 2027. Get your PVC. Engage friends and family. Every vote must count.',
      'OK is Okay. NDC is Okay. Nigeria will be Okay.',
      '',
      'Read more & share: ' + link,
      '#OKisOkay #NDC2027 #YewaNorth #ImekoAfon #PeterObi #NewNigeria #21Days #FromConsumptionToProduction #OluwadaraKehinde'
    ].join('\n');
  }
};
