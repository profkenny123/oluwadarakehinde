window.TODAY_TASK = {
  date: '2026-12-12',
  title: 'Peter Obi shuts down Port Harcourt: Return governance to the people — 35 days to election',
  desc: 'With 35 days to the 16 January 2027 election, NDC presidential candidate Peter Obi, alongside Rivers governorship candidate Dumo Lulu-Briggs, led a massive campaign roadshow through Port Harcourt. Crowds filled Ikoku Market, Ikwerre Road, Aba Road and more. He vowed to return governance to ordinary Nigerians, end the system that reduces people to beggars, and prioritise security, education, healthcare and production. Pair with Oluwadara Kehinde (Akan)\u2019s people-centred agenda. Engage friends and family. Get your PVC. A New Nigeria is Possible.',
  image: '/assets/candidate-profile.jpg',
  share: function () {
    var link = (typeof shareLink === 'function') ? shareLink() : (window.location.origin + '/');
    return [
      '35 DAYS TO ELECTION — OBI SHUTS DOWN PORT HARCOURT + LOCAL AGENDA',
      '',
      'Peter Obi and Dumo Lulu-Briggs drew huge crowds in Port Harcourt: return governance to the people. No more for a privileged few.',
      'Security, education, healthcare, production. Public money for public good.',
      '',
      'Pair the national vision with Oluwadara Kehinde (Akan)\u2019s people-centred agenda for Yewa North / Imeko-Afon:',
      '\u2022 Youth Empowerment',
      '\u2022 Agriculture & Value Addition',
      '\u2022 Education & Skills',
      '\u2022 Accountable Representation',
      '\u2022 Infrastructure & Rural Welfare',
      '',
      'Get your PVC. Talk to friends and family. Vote Oluwadara Kehinde (Akan).',
      'OK is Okay. NDC is Okay. Nigeria will be Okay.',
      '',
      'Watch: https://www.youtube.com/watch?v=GBITexm6LTU',
      'Join and share: ' + link,
      '#OKisOkay #NDC2027 #YewaNorth #ImekoAfon #PeterObi #NewNigeria #35Days #PortHarcourt #Rivers'
    ].join('\n');
  }
};
