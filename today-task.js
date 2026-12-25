window.TODAY_TASK = {
  date: '2026-12-25',
  title: 'Merry Christmas Day — 22 Days to a New Nigeria. Share hope, Oluwadara Kehinde (Akan) and the NDC vision',
  desc: 'Today is Christmas Day, 25 December 2026, with 22 days until the 16 January 2027 election. Oluwadara Kehinde (Akan) joins Peter Obi’s message: Christmas is a sacred assurance that light overcomes darkness and God has not forsaken Nigeria. Share the festive greeting, the people-centred agenda for Yewa North / Imeko-Afon, and the national call for leaders of character, competence and compassion. Engage friends and family. Get your PVC. A New Nigeria is Possible.',
  image: '/assets/candidate-profile.jpg',
  share: function () {
    var link = (typeof shareLink === 'function') ? shareLink() : (window.location.origin + '/');
    return [
      'MERRY CHRISTMAS DAY — 22 DAYS TO A NEW NIGERIA',
      '',
      'Oluwadara Kehinde (Akan) wishes you and your family a joyful, peaceful Christmas.',
      '',
      'As Peter Obi said today: “Christmas is far more than a time of celebration and festivity. It is a sacred assurance that light will ultimately overcome darkness, hope will prevail over despair, and love will conquer hatred. God has not forsaken Nigeria.”',
      '',
      'Pair this season of goodwill with the people-centred agenda for Yewa North / Imeko-Afon:',
      '• Youth Empowerment',
      '• Agriculture & Value Addition',
      '• Entrepreneurship & Small Business',
      '• Education & Skills',
      '• Accountable Representation',
      '• Infrastructure & Rural Welfare',
      '',
      'Reject violence, vote-buying and divisions. Elect leaders of character, competence and compassion. 22 days to 16 January 2027.',
      '',
      'Get your PVC. Talk to friends and family. Vote Oluwadara Kehinde (Akan).',
      'OK is Okay. NDC is Okay. Nigeria will be Okay.',
      '',
      'See more: ' + link,
      '#OKisOkay #NDC2027 #YewaNorth #ImekoAfon #PeterObi #NewNigeria #22Days #MerryChristmas #OluwadaraKehinde'
    ].join('\n');
  }
};
