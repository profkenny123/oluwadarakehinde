window.TODAY_TASK = {
  date: '2026-12-23',
  title: 'Share the 24 Days to Election update: NDC leadership unveils nationwide rallies & Obi engages Yobe \u2014 engage friends and family',
  desc: 'With 24 days to the 16 January 2027 election, today\u2019s task is to share the latest NDC momentum. National Leader Seriake Dickson met Peter Obi, Kwankwaso and other leaders; formal nationwide campaign rallies are now beginning. Obi and Kwankwaso visited Nguru, Yobe, paid courtesy to the Emir of Nguru and reaffirmed commitment to uniting, securing Nigeria and investing in healthcare, education and poverty reduction. Pair this national vision with Oluwadara Kehinde (Akan)\u2019s people-centred agenda for Yewa North / Imeko-Afon. Engage friends and family. Get your PVC. A New Nigeria is Possible.',
  image: '/assets/candidate-profile.jpg',
  share: function () {
    var link = (typeof shareLink === 'function') ? shareLink() : (window.location.origin + '/');
    return [
      '24 DAYS TO ELECTION \u2014 NDC READY FOR NATIONWIDE RALLIES',
      '',
      'With 24 days to 16 January 2027, NDC National Leader Seriake Dickson met Peter Obi, Rabiu Kwankwaso and other leaders. They announced the start of formal nationwide campaign rallies involving full party leadership. 100% polling agents submitted.',
      '',
      'Obi & Kwankwaso also engaged Yobe (Nguru): courtesy visit to Emir of Nguru, commitment to unite & secure Nigeria, invest in healthcare, education and lift people out of poverty. Yobe will be secure and productive.',
      '',
      'Pair the national vision with Oluwadara Kehinde (Akan)\u2019s local agenda for Yewa North / Imeko-Afon:',
      '\u2022 Youth Empowerment',
      '\u2022 Agriculture & Value Addition',
      '\u2022 Entrepreneurship & Small Business',
      '\u2022 Education & Skills',
      '\u2022 Accountable Representation',
      '\u2022 Infrastructure & Rural Welfare',
      '',
      'Get your PVC. Talk to friends and family. Vote Oluwadara Kehinde (Akan).',
      'OK is Okay. NDC is Okay. Nigeria will be Okay.',
      '',
      'Read more: https://pmnewsnigeria.com/2026/12/23/2027-dickson-meets-obi-kwankwaso-unveils-plans-for-ndcs-nationwide-rallies/',
      'See more: ' + link,
      '#OKisOkay #NDC2027 #YewaNorth #ImekoAfon #PeterObi #NewNigeria #24Days #OluwadaraKehinde'
    ].join('\n');
  }
};
