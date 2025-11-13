export const destinations = [
  //   {
  //     id: 1,
  //     name: "Taj Mahal, Agra",
  //     image: "https://upload.wikimedia.org/wikipedia/commons/d/da/Taj-Mahal.jpg",
  //     video:
  //       "https://v.ftcdn.net/11/05/51/50/700_F_1105515012_zEUXZ7l4XmwrjlhWE4qhhb6QQYIX0tdt_ST.mp4",
  //     details:
  //       "A UNESCO World Heritage Site and one of the Seven Wonders of the World.",
  //     travel: "Reach via Agra Cantt station or 3hr drive from Delhi.",
  //     beneficiary: "Boosts artisans, guides, and cultural heritage economy.",
  //   },
  //   {
  //     id: 2,
  //     name: "Jaipur, Rajasthan",
  //     image: "/destination-image/jaipur.png",
  //     video:
  //       "https://v.ftcdn.net/06/30/26/78/700_F_630267862_8nJSw8r159P7tq3cFxjqtjolRMUZpjVo_ST.mp4",
  //     details:
  //       "The Pink City of India, famous for forts, palaces, and vibrant culture.",
  //     travel: "Connected by Jaipur Airport and railway routes.",
  //     beneficiary: "Supports handicrafts, folk artists, and cultural tourism.",
  //   },
  //   {
  //     id: 3,
  //     name: "Varanasi, Uttar Pradesh",
  //     image: "/destination-image/varansi.png",
  //     video:
  //       "https://v.ftcdn.net/13/73/73/60/700_F_1373736039_VlOWQP9Ij77t6myG2T2hv6ZkBx3Ju4MZ_ST.mp4",
  //     details:
  //       "One of the world’s oldest cities, known for ghats and Ganga Aarti.",
  //     travel: "Accessible by Varanasi Junction and Airport.",
  //     beneficiary: "Supports priests, silk weavers, boatmen, and pilgrims.",
  //   },
  //   {
  //     id: 4,
  //     name: "Kerala Backwaters",
  //     image: "/destination-image/Kerala Backwaters.png",
  //     video:
  //       "https://v.ftcdn.net/16/12/32/89/700_F_1612328993_OQguNMpJA0m6ink9m7Bw1isovx5W9DKG_ST.mp4",
  //     details: "Houseboats, lagoons, and serene landscapes in Kerala.",
  //     travel: "Nearest airport Kochi, Alleppey is the hub.",
  //     beneficiary: "Boosts eco-tourism, Ayurveda, and fishermen.",
  //   },
  //   {
  //     id: 5,
  //     name: "Goa Beaches",
  //     image: "/destination-image/Goa Beaches.png",
  //     video:
  //       "https://v.ftcdn.net/04/90/09/11/700_F_490091114_pDWrhc08O68IxT0DgQ4Rbtp1Dn8A3syC_ST.mp4",
  //     details: "Famous for sandy beaches, nightlife, and water sports.",
  //     travel: "Connected via Dabolim Airport and Madgaon railway.",
  //     beneficiary: "Supports beach businesses, fishermen, and adventure sports.",
  //   },
  //   {
  //     id: 6,
  //     name: "Red Fort, Delhi",
  //     image: "/destination-image/red fort.png",
  //     video:
  //       "https://v.ftcdn.net/02/70/60/59/700_F_270605995_KcUiuEYmNnHUhIBJY8XoPBmiIXxHSjVc_ST.mp4",
  //     details: "Historic fort and symbol of India's independence.",
  //     travel: "Well connected by Delhi Metro and railway.",
  //     beneficiary: "Supports guides, local markets, and cultural heritage.",
  //   },
  //   {
  //     id: 7,
  //     name: "India Gate, Delhi",
  //     image:
  //       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwiHkAGZ-hRmiah-2-OBlL2-XHVJfvR4PLHGRkCQbkrAX1Imb7LCDHVXPKAeDCO2lAjDM&usqp=CAU",
  //     video:
  //       "https://v.ftcdn.net/04/24/93/55/700_F_424935536_io6P16KtHSwoutucfrNt2RCrSuZ5osSM_ST.mp4",
  //     details: "War memorial and iconic landmark in Delhi.",
  //     travel: "Located in central Delhi, easily accessible.",
  //     beneficiary: "Supports local vendors, tourism, and cultural pride.",
  //   },
  //   {
  //     id: 8,
  //     name: "Mysore Palace, Karnataka",
  //     image:
  //       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEuZeNbjoGvgWOYg-Ac-WDH0G1o6O5Rv5NRQP5pBwbdBuFDdWoukt2SguR10nkl9rkzbQ&usqp=CAU",
  //     details: "Royal residence and architectural marvel in Mysuru.",
  //     travel: "Connected via Mysuru Railway Station and airport.",
  //     beneficiary: "Boosts artisans, local guides, and cultural shows.",
  //   },
  //   {
  //     id: 9,
  //     name: "Meenakshi Temple, Madurai",
  //     image:
  //       "https://lh3.googleusercontent.com/gps-cs-s/AC9h4npuYEKDFg9X6KF2Q5ogoQkMUv7o3Geq5dhNtXDUCu1KoCFJuRqGkvSDjo8lqDaoEfkem2WQ-OvMJeI40x_VDEzGVtVJJlGDT9w4wf9ys9g1uB8s9OAAklcGTsoxxeTFc3tFvwpjKA=w243-h174-n-k-no-nu",
  //     video:
  //       "https://v.ftcdn.net/07/00/50/75/700_F_700507536_mKPjwdMy1GdZrF3czAFNAC0lv7Y9cJqw_ST.mp4",
  //     details: "Dravidian-style temple dedicated to Goddess Meenakshi.",
  //     travel: "Madurai Junction railway and airport nearby.",
  //     beneficiary: "Supports priests, flower sellers, and artisans.",
  //   },
  //   {
  //     id: 10,
  //     name: "Golden Temple, Amritsar",
  //     image:
  //       "https://media.istockphoto.com/id/535570117/photo/golden-temple-in-amritsar-punjab-india.jpg?s=612x612&w=0&k=20&c=TAgZK64Qz6YsljOK1rXZrrW1u1YSlb9e_YBEmm2pfBw=",
  //     video:
  //       "https://v.ftcdn.net/06/42/01/02/700_F_642010255_FnCPSJLYlHT3eJTyn9vqf2N3PI3tKxFI_ST.mp4",
  //     details: "Spiritual center of Sikhism with serene surroundings.",
  //     travel: "Connected by Amritsar Junction and Sri Guru Ram Dass Jee Airport.",
  //     beneficiary: "Supports langar kitchens, volunteers, and pilgrims.",
  //   },
  //   {
  //     id: 11,
  //     name: "Ajanta & Ellora Caves, Maharashtra",
  //     image:
  //       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5j8CjQtH2OFg1sTabcusqWSEqdMEAIRg9lw&s",
  //     video:
  //       "https://v.ftcdn.net/02/03/15/80/700_F_203158037_6euugl0aTjyCBptqObGJ5hJkGBV46lx3_ST.mp4",
  //     details: "Ancient rock-cut caves with Buddhist, Hindu, and Jain heritage.",
  //     travel: "Connected via Aurangabad airport and railway.",
  //     beneficiary: "Supports historians, tourism guides, and craftsmen.",
  //   },
  //   {
  //     id: 12,
  //     name: "Charminar, Hyderabad",
  //     image:
  //       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSF4TIGnP3I5GKxMdwGcdVOCeXCkugHFmcUyg&s",
  //     video:
  //       "https://v.ftcdn.net/05/78/27/79/700_F_578277916_8er75Zehus2AfnRIS8dYOTlttPJu2o8N_ST.mp4",
  //     details: "Famous monument and mosque in the heart of Hyderabad.",
  //     travel: "Connected via Hyderabad Metro and railway.",
  //     beneficiary: "Supports pearl traders, food vendors, and artisans.",
  //   },
  //   {
  //     id: 13,
  //     name: "Rishikesh, Uttarakhand",
  //     image:
  //       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqkYnMUXct4Lz__6nAbK2yWH2tZrpCBQZyrw&s",
  //     video:
  //       "https://v.ftcdn.net/02/72/33/50/240_F_272335008_1l4yPy4RNMtM4qPmXcH9Kps0C8RXY0iP_ST.mp4",
  //     details: "Yoga capital of the world on the banks of River Ganga.",
  //     travel: "Nearest airport Dehradun, connected via railway & road.",
  //     beneficiary: "Supports yoga trainers, ashrams, and rafting businesses.",
  //   },
  //   {
  //     id: 14,
  //     name: "Leh-Ladakh, Jammu & Kashmir",
  //     video:
  //       "https://v.ftcdn.net/02/76/92/71/700_F_276927107_kUhLjlKgkmVLyOXOqrKnugloBLPPhfxI_ST.mp4",
  //     image:
  //       "https://www.shutterstock.com/image-photo/leh-ladakh-nestled-northern-indian-260nw-2419528909.jpg",
  //     details: "Himalayan landscapes, monasteries, and adventure tourism.",
  //     travel: "Connected via Leh Airport and roadways.",
  //     beneficiary: "Supports monks, guides, bikers, and homestays.",
  //   },
  //   {
  //     id: 15,
  //     name: "Konark Sun Temple, Odisha",
  //     image:
  //       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRabpdPeb1_HkQfRfZBJPhSXcObTUBLQhhYfg&s",
  //     video:
  //       "https://v.ftcdn.net/08/67/62/54/700_F_867625469_gsHufqoB5gG5Q346P6e7xoI7aZ5XqUCl_ST.mp4",
  //     details: "UNESCO World Heritage temple shaped like a chariot.",
  //     travel: "Connected via Bhubaneswar airport and railway.",
  //     beneficiary: "Supports sculptors, priests, and cultural festivals.",
  //   },
  //   {
  //     id: 16,
  //     name: "Kaziranga National Park, Assam",
  //     image:
  //       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfeB4BucyodkzDEWjId5pmkh97SKlXCVjIOw&s",
  //     video:
  //       "https://v.ftcdn.net/07/27/12/72/700_F_727127233_6PmE7fdI0lvBeh4WnF5FRVQelVIjrD2G_ST.mp4",
  //     details: "Home to the endangered one-horned rhinoceros.",
  //     travel: "Nearest airport Jorhat, connected via railway & road.",
  //     beneficiary: "Supports wildlife conservation and eco-tourism.",
  //   },
  //   {
  //     id: 17,
  //     name: "Darjeeling, West Bengal",
  //     image:
  //       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEK-5W5p2Mn0HmwnF0_gkMTtGzB_78_3tSmw&s",
  //     video:
  //       "https://v.ftcdn.net/15/05/49/57/700_F_1505495791_uE4CQXAPDiKq1tQzdhjthckMftNd1V0w_ST.mp4",
  //     details: "Known for tea gardens and the Darjeeling Himalayan Railway.",
  //     travel: "Connected via New Jalpaiguri railway and Bagdogra airport.",
  //     beneficiary: "Supports tea industry and local tourism.",
  //   },
  //   {
  //     id: 18,
  //     name: "Andaman & Nicobar Islands",
  //     image:
  //       "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcRjnp3jxCLXIBSsJruIfQwTrrBpmord6VQnB_XtQr_zWNM6oaM6DcnGe2zWwBcw1j9BWXDvlnFCkjdb7Nwa9NOLMvM9hJ8D3HKNxT-fSQ",
  //     video:
  //       "https://v.ftcdn.net/03/95/58/16/240_F_395581669_3RqrezQNMABwsQCUxGgc5R5muIG3K6SD_ST.mp4",
  //     details: "Pristine beaches and coral reefs in the Bay of Bengal.",
  //     travel: "Connected via Veer Savarkar International Airport, Port Blair.",
  //     beneficiary: "Supports marine life conservation and island tourism.",
  //   },
  //   {
  //     id: 19,
  //     name: "Sundarbans National Park, West Bengal",
  //     image:
  //       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIKJjPCTf8NwVfb9p5nANID5-q5jN3YwIqVg&s",
  //     video:
  //       "https://v.ftcdn.net/11/33/28/05/700_F_1133280530_SMyfLMhUj5OIpkaXqlaRiD0wAXGYtb8L_ST.mp4",
  //     details: "Largest tidal halophytic mangrove forest in the world.",
  //     travel: "Accessible via Kolkata and then by boat.",
  //     beneficiary: "Supports biodiversity and local fishing communities.",
  //   },
  //   {
  //     id: 20,
  //     name: "Spiti Valley, Himachal Pradesh",
  //     image:
  //       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRa8M6w6qo6Qaj2MPd-MdXsFqg0lNqBZSDCKg&s",
  //     video:
  //       "https://v.ftcdn.net/15/33/58/48/700_F_1533584854_yXxWWRmQyEb9JrJyOfCdZKsDtnrDTw8p_ST.mp4",
  //     details: "High-altitude desert with Buddhist monasteries.",
  //     travel: "Connected via Kullu-Manali and Shimla roads.",
  //     beneficiary: "Supports local handicrafts and homestays.",
  //   },
  //   {
  //     id: 21,
  //     name: "Gokarna, Karnataka",
  //     image:
  //       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpGIlA6_2pL-tjWiQS7acpriLseM32I4ishw&s",
  //     video:
  //       "https://v.ftcdn.net/04/26/14/83/700_F_426148317_4es9CMQPmsnHrnrhsLzFBPNKpsnHVfjP_ST.mp4",
  //     details: "Less commercialized alternative to Goa's beaches.",
  //     travel: "Nearest airport Dabolim, connected via railway & road.",
  //     beneficiary: "Supports local fishermen and eco-tourism.",
  //   },
  //   {
  //     id: 22,
  //     name: "Dzukou Valley, Nagaland",
  //     image:
  //       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSYxh95NQDKB1vVfOn5ztjw72112Y5waA9sA&s",
  //     video:
  //       "https://v.ftcdn.net/05/44/87/49/700_F_544874915_vcMtw1ueUdgu2VPhn4tDoUi3FurOrGcg_ST.mp4",
  //     details: "Famous for its seasonal Dzukou lilies.",
  //     travel: "Accessible via Kohima and then by trek.",
  //     beneficiary: "Supports local tribes and trekking guides.",
  //   },
  //   {
  //     id: 23,
  //     name: "Majuli Island, Assam",
  //     image:
  //       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_D25ZtlY3i3PkiFirzlkuCM4ViMXMxGGYbA&s",
  //     video:
  //       "https://v.ftcdn.net/08/08/62/93/700_F_808629335_VQtcnVHABxNLret0FI7I1guAD5lYwHVE_ST.mp4",
  //     details: "World's largest river island with Vaishnavite culture.",
  //     travel: "Accessible via ferry from Jorhat.",
  //     beneficiary: "Supports cultural tourism and local artisans.",
  //   },
  //   {
  //     id: 24,
  //     name: "Hornbill Festival, Nagaland",
  //     image:
  //       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1AMnf8xU4kq0z5cSw3NilIHxTp_Qr9xdLmQ&s",
  //     video:
  //       "https://v.ftcdn.net/07/64/22/28/700_F_764222860_29UsehHVxhf9ywopa1oCuUUEaEuwRv54_ST.mp4",
  //     details: "Annual cultural festival showcasing Naga traditions.",
  //     travel: "Held in Kis,ama, accessible via Dimapur airport.",
  //     beneficiary: "Supports local tribes, artisans, and performers.",
  //   },
  //   {
  //     id: 25,
  //     name: "Hampi, Karnataka",
  //     image:
  //       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSboA_yHZmAq1I_TRXqTM1tyXyIf67TK0oIAg&s",
  //     video:
  //       "https://v.ftcdn.net/15/31/81/70/700_F_1531817010_Ie94TMPq1VPrL9D6XMslmRx6yZ3V1xkC_ST.mp4",
  //     details:
  //       "UNESCO World Heritage Site with ancient ruins of Vijayanagara Empire.",
  //     travel: "Nearest railway station Hospet, connected via bus and taxi.",
  //     beneficiary: "Supports local guides, artisans, and heritage tourism.",
  //   },
  //   {
  //     id: 26,
  //     name: "Ranthambore National Park, Rajasthan",
  //     image:
  //       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPVQu3NSsFKP9IYJVgZ5QwIPxorvI0NlCL1g&s",
  //     video:
  //       "https://v.ftcdn.net/06/52/43/28/700_F_652432851_2G6FruBxuxZ75fiL9i5ep1VrecRzK0WN_ST.mp4",
  //     details: "Famous for Bengal tigers and wildlife safaris.",
  //     travel: "Nearest railway Sawai Madhopur, connected via road.",
  //     beneficiary:
  //       "Supports conservation efforts, local guides, and safari tourism.",
  //   },
  //   {
  //     id: 27,
  //     name: "Jaisalmer Fort, Rajasthan",
  //     image:
  //       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQvodMomOOiQdh9rOdncv6igD2Yiho5EGySg&s",
  //     video:
  //       "https://v.ftcdn.net/11/69/94/06/700_F_1169940613_0MQKWUZmoQk1oFQBXE9jV3UBuiqi5siA_ST.mp4",
  //     details: "Golden Fort known as 'Sonar Quila', a UNESCO heritage site.",
  //     travel: "Connected via Jaisalmer railway station and desert roadways.",
  //     beneficiary: "Supports artisans, desert tours, and local businesses.",
  //   },
  //   {
  //     id: 28,
  //     name: "Coorg, Karnataka",
  //     image:
  //       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdBBE6LJ7rIrYahPvow3JVG48tYksbJB-uoA&s",
  //     video:
  //       "https://v.ftcdn.net/16/54/98/10/700_F_1654981096_jZuckaZxVO68IXq2Qh18T5VEsCXVvBNP_ST.mp4",
  //     details: "Scenic hill station known for coffee plantations and waterfalls.",
  //     travel: "Nearest airport Mangalore, connected via Mysore & road.",
  //     beneficiary: "Supports plantations, homestays, and eco-tourism.",
  //   },
  //   {
  //     id: 29,
  //     name: "Shimla, Himachal Pradesh",
  //     image:
  //       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvgBn7BnCkXpDZSXHvLh45C71A9i7SYWklXA&s",
  //     video:
  //       "https://v.ftcdn.net/16/47/35/12/240_F_1647351284_Pe2ZlVcrD9FZuiwRuJgXvqiBaiFKrp8I_ST.mp4",
  //     details: "Famous hill station and former summer capital of British India.",
  //     travel: "Nearest airport Shimla, connected via Kalka-Shimla toy train.",
  //     beneficiary: "Supports local shops, hotels, and tourism services.",
  //   },
  //   {
  //     id: 30,
  //     name: "Manali, Himachal Pradesh",
  //     image:
  //       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSypWDxnMmbaZUa895ZAlouYEN1gjnCmEOc8q7UoyGS0aLMITGyJeT6I7pRh2fSF1jwIT4&usqp=CAU",
  //     video:
  //       "https://v.ftcdn.net/08/35/80/24/700_F_835802414_iEoNMarc08SRBaLZKTHekK3dn6QoQwnO_ST.mp4",
  //     details: "Popular hill station for adventure sports and snow activities.",
  //     travel: "Nearest airport Bhuntar, connected via road and buses.",
  //     beneficiary: "Supports adventure tourism, hotels, and local guides.",
  //   },
  //   {
  //     id: 31,
  //     name: "Khajuraho Temples, Madhya Pradesh",
  //     image:
  //       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtv2qbTTOvDB0dtoBKuxCNqkfQOqs4ZiVhEPZaJZclpYz3lHXZHrIYLiPs6AcYcoXKVTc&usqp=CAU",
  //     video:
  //       "https://v.ftcdn.net/09/85/20/88/700_F_985208825_qb6Lmmhc6gcXr16ziE3d39dW1TkgVpnv_ST.mp4",
  //     details: "Famous for erotic sculptures and UNESCO World Heritage site.",
  //     travel: "Khajuraho Airport and railway connectivity available.",
  //     beneficiary: "Supports cultural tourism, guides, and artisans.",
  //   },
  //   {
  //     id: 32,
  //     name: "Bodh Gaya, Bihar",
  //     image:
  //       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSW5P79vfQST-JtXeC4WJkqvzQZeuva85H9g&s",
  //     video:
  //       "https://v.ftcdn.net/04/52/31/69/700_F_452316960_Fj0rXRB9c0OzWOXziQiqEiJ3ezeiOKgk_ST.mp4",
  //     details: "The place where Buddha attained enlightenment.",
  //     travel: "Nearest Gaya Airport and railway station.",
  //     beneficiary: "Supports pilgrims, monasteries, and cultural tourism.",
  //   },
  //   {
  //     id: 33,
  //     name: "Kedarnath Temple, Uttarakhand",
  //     image:
  //       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWv436KOWgs-KQ-GFstF0W3tZ1JA4O-eHS-Q&s",
  //     video:
  //       "https://v.ftcdn.net/16/34/42/19/700_F_1634421976_tvnZApqNU0bJQKJfd2tJchgM0RQqjvbW_ST.mp4",
  //     details: "One of the holiest Hindu temples dedicated to Lord Shiva.",
  //     travel: "Accessible via helicopter or trek from Gaurikund.",
  //     beneficiary: "Supports priests, pilgrims, and local guides.",
  //   },
  //   {
  //     id: 34,
  //     name: "Bikaner, Rajasthan",
  //     image:
  //       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTStK_ugHviUYEwXsZbNff136dsjIaAMPwL0nOiVSfa_s8p8_hHZeU-E2yZPPy-sBa9bRk&usqp=CAU",
  //     video:
  //       "https://v.ftcdn.net/10/87/48/93/700_F_1087489311_TlSvY5DFc6jlNYbzocRktnhWEOfq2JK5_ST.mp4",
  //     details: "Famous for Junagarh Fort and desert culture.",
  //     travel: "Bikaner railway station, connected by roadways.",
  //     beneficiary: "Supports desert tourism, camel safaris, and artisans.",
  //   },
  //   {
  //     id: 35,
  //     name: "Udaipur, Rajasthan",
  //     image:
  //       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQifzOqlQY9jdFMZhyLe6Cq2mu6HtCH4VP89w&s",
  //     video:
  //       "https://v.ftcdn.net/07/75/67/07/700_F_775670786_H1JjjrksgkfBSCufTbTJcwez9hf8RpQG_ST.mp4",
  //     details: "City of Lakes with palaces and heritage hotels.",
  //     travel: "Maharana Pratap Airport, connected via railway.",
  //     beneficiary: "Supports hotels, boat rides, and handicraft industry.",
  //   },
  //   {
  //     id: 36,
  //     name: "Chandigarh, Punjab/Haryana",
  //     image:
  //       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjS6FF0kmUj4xD84ZnV9Ko_G--z_RuIIZESg&s",
  //     video:
  //       "https://v.ftcdn.net/10/09/85/87/700_F_1009858783_MwaqI3iuSxOcbv6600IxyS78itAroya4_ST.mp4",
  //     details: "Planned city famous for Rock Garden and Sukhna Lake.",
  //     travel: "Chandigarh Airport and railway station.",
  //     beneficiary: "Supports local artisans, tourism, and cultural activities.",
  //   },
  //   {
  //     id: 37,
  //     name: "Sanchi Stupa, Madhya Pradesh",
  //     image:
  //       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTL8NL33555HQk7Lbwb5pbxHhZ2AxdvNT6Wiw&s",
  //     video:
  //       "https://v.ftcdn.net/06/71/93/34/240_F_671933484_Dp0OzkqmAfacmbpMUSkusqhNNlNMwBBY_ST.mp4",
  //     details: "Buddhist complex and UNESCO World Heritage Site.",
  //     travel: "Nearest Bhopal Airport and railway.",
  //     beneficiary: "Supports heritage tourism, guides, and cultural studies.",
  //   },
  //   {
  //     id: 38,
  //     name: "Ranthambore Fort, Rajasthan",
  //     image:
  //       "https://assets-news.housing.com/news/wp-content/uploads/2021/02/03141105/Rajasthan%E2%80%99s-Historic-Ranthambore-Fort-could-be-worth-more-than-Rs-6500-crores-shutterstock_1371440273.jpg",
  //     video:
  //       "https://v.ftcdn.net/03/86/79/05/700_F_386790577_4E2CiGGvfoKLyuTgBcQjVINwDgewW5lQ_ST.mp4",
  //     details: "Historic fort inside Ranthambore National Park.",
  //     travel: "Nearest railway Sawai Madhopur, connected via road.",
  //     beneficiary: "Supports wildlife tourism and local guides.",
  //   },
  //   {
  //     id: 39,
  //     name: "Khajjiar, Himachal Pradesh",
  //     image:
  //       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHei8eUYOn9tDgEZDk5VrQTmh5PzfNqYybFs0flJ-HLdNSZBKVdRzNR3OKcp0lSEvbWx0&usqp=CAU",
  //     video:
  //       "https://v.ftcdn.net/05/31/04/30/700_F_531043023_MIKGwNTm1vGloEA0cW4YrnfwyJke3YgT_ST.mp4",
  //     details: "Scenic meadow known as 'Mini Switzerland of India'.",
  //     travel: "Nearest airport Dharamshala, connected via road.",
  //     beneficiary: "Supports local tourism, homestays, and trekking.",
  //   },
  //   {
  //     id: 40,
  //     name: "Alleppey, Kerala",
  //     image:
  //       "https://lh3.googleusercontent.com/gps-cs-s/AC9h4nqPgHqVb8HlNjZsgtYtsYgVYhW3B1shDr0M4KzBsoyebpkqt2FNQtWG3dxiEkF18h82vr0ND69hIWJ2tqflwPAqvNfbPFKN2pITJvUq4fRP1HgauyRV_RgUwp6XhCwiprUgPvSIVQ=w675-h390-n-k-no",
  //     video:
  //       "https://v.ftcdn.net/03/23/70/72/700_F_323707213_aoZlyi0yCBSrqqXKBtAuUYa6ddZOAfWb_ST.mp4",
  //     details: "Known for backwater cruises and houseboats.",
  //     travel: "Nearest airport Kochi, connected via road and rail.",
  //     beneficiary: "Supports local boat operators and tourism economy.",
  //   },
  //   {
  //     id: 41,
  //     name: "Ooty, Tamil Nadu",
  //     image:
  //       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFFRiWalBnQ4eg4PpXWHP7L7DevFFiZWdxnw&s",
  //     video:
  //       "https://v.ftcdn.net/05/74/44/53/700_F_574445344_MxbLlGRiesxdwMS7rqbKKgFVba74c5PS_ST.mp4",
  //     details: "Popular hill station with tea gardens and botanical gardens.",
  //     travel: "Nearest railway station Ooty, Coimbatore airport.",
  //     beneficiary: "Supports plantations, local tourism, and handicrafts.",
  //   },
  //   {
  //     id: 42,
  //     name: "Mahabalipuram, Tamil Nadu",
  //     image:
  //       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5zDz5lvi7ijSfXHA2aK81ar8ueESRPb3eqQ&s",
  //     video:
  //       "https://v.ftcdn.net/00/99/97/08/700_F_99970898_gEQGggjDSM7dCMH7YdoqLsTOMKr82bJZ_ST.mp4",
  //     details: "UNESCO World Heritage site with ancient rock-cut temples.",
  //     travel: "Nearest Chennai Airport and railway station.",
  //     beneficiary: "Supports cultural tourism, sculptors, and guides.",
  //   },
  //   {
  //     id: 43,
  //     name: "Kumarakom, Kerala",
  //     image:
  //       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwiF44MHAOpA2aPNpHIEJlAh4IR4PYHdzy4w&s",
  //     video:
  //       "https://v.ftcdn.net/05/32/13/72/700_F_532137270_f0lqAjpcmnGNY5GtIl9UYeNjQbuW4PkK_ST.mp4",
  //     details: "Backwater destination with bird sanctuary and houseboats.",
  //     travel: "Nearest airport Kochi, connected via road.",
  //     beneficiary: "Supports eco-tourism and local community.",
  //   },
  //   {
  //     id: 44,
  //     name: "Jodhpur, Rajasthan",
  //     image:
  //       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOk7oPwlBht51Nk4d9LQQ0py6KYzJuVgAdHA&s",
  //     video:
  //       "https://v.ftcdn.net/02/90/19/63/700_F_290196355_CiABHGmitVSIg3LEYk9APHWnlE52HcrJ_ST.mp4",
  //     details: "The Blue City famous for Mehrangarh Fort.",
  //     travel: "Nearest airport Jodhpur, connected via railway.",
  //     beneficiary: "Supports artisans, hotels, and tourism economy.",
  //   },
  //   {
  //     id: 45,
  //     name: "Puri, Odisha",
  //     image:
  //       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAa9UwjCctw2Jiz8sRwCDZ0gKUsco3k3agSA&s",
  //     video:
  //       "https://v.ftcdn.net/05/90/53/46/700_F_590534663_OthXZvoXNqMcV2hH4CDYxoQTU12VCI07_ST.mp4",
  //     details: "Pilgrimage site famous for Jagannath Temple and beaches.",
  //     travel: "Nearest airport Bhubaneswar, connected via railway.",
  //     beneficiary: "Supports priests, pilgrims, and local economy.",
  //   },
  //   {
  //     id: 46,
  //     name: "Srinagar, Jammu & Kashmir",
  //     image:
  //       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-GMgapCIRO6cWc35UZeKaDhnZqSgQKIenTA&s",
  //     video:
  //       "https://v.ftcdn.net/15/56/83/32/700_F_1556833201_jd9spDJEmaK6wmsuAgJSa9B7lU0JMKtB_ST.mp4",
  //     details: "Famous for Dal Lake, houseboats, and gardens.",
  //     travel: "Srinagar Airport, connected via road and rail.",
  //     beneficiary: "Supports houseboat tourism, local guides, and handicrafts.",
  //   },
  //   {
  //     id: 47,
  //     name: "Ranthambore Tiger Reserve, Rajasthan",
  //     image:
  //       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrFUxgkO9I2YQli0Yqhz7tCDFEtP8iso-CrA&s",
  //     video:
  //       "https://v.ftcdn.net/13/38/67/24/240_F_1338672430_L7b9PeEqllmauAmBIrWtfNJoMPNRT07v_ST.mp4",
  //     details: "Tiger sanctuary with rich biodiversity.",
  //     travel: "Nearest railway Sawai Madhopur.",
  //     beneficiary: "Supports conservation, wildlife tourism, and local economy.",
  //   },
  //   {
  //     id: 48,
  //     name: "Ajmer, Rajasthan",
  //     image:
  //       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbSvsKjk6rsacGVAt5nkHlve0PruhfQ4TsoQ&s",
  //     video:
  //       "https://v.ftcdn.net/16/87/93/22/240_F_1687932298_JvE21jU0Tq8dfRnmv4E2bYYMNastMFz3_ST.mp4",
  //     details: "Famous for Ajmer Sharif Dargah, Sufi pilgrimage site.",
  //     travel: "Connected via Ajmer railway station and airport.",
  //     beneficiary: "Supports pilgrimage tourism and local economy.",
  //   },
  //   {
  //     id: 49,
  //     name: "Rameswaram, Tamil Nadu",
  //     image:
  //       "https://s7ap1.scene7.com/is/image/incredibleindia/pamban-bridge-rameswaram-tamil-nadu-city-ff-1?qlt=82&ts=1727162087222",
  //     video:
  //       "https://v.ftcdn.net/10/76/61/06/700_F_1076610674_Yd9UM3WhCshgHwNanVWdCbpwnOeC55dk_ST.mp4",
  //     details: "Pilgrimage town with famous Ramanathaswamy Temple.",
  //     travel: "Nearest airport Madurai, connected via railway.",
  //     beneficiary: "Supports pilgrims, temple economy, and local guides.",
  //   },
  //   {
  //     id: 50,
  //     name: "Thanjavur, Tamil Nadu",
  //     image:
  //       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRW9X68YqjH407tM3Kcp4nDxxgKPrEDF8oeWg&s",
  //     video:
  //       "https://v.ftcdn.net/15/56/77/96/700_F_1556779606_bgh3K5p1TwT769aPunzimQdSMYzjN7pX_ST.mp4",
  //     details: "Famous for Brihadeeswarar Temple and Chola architecture.",
  //     travel: "Nearest airport Tiruchirapalli, connected via road.",
  //     beneficiary: "Supports heritage tourism and artisans.",
  //   },
  //   {
  //     id: 51,
  //     name: "Jamnagar, Gujarat",
  //     image:
  //       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBTSutkYS7qU41H8V3ORbiLGeDnM1MsAEzPA&s",
  //     video:
  //       "https://v.ftcdn.net/01/01/80/63/700_F_101806332_j9HLk0CbPHzdgqLeRnzj5PMzw26e81yi_ST.mp4",
  //     details: "Known for Lakhota Fort and Gir National Park access.",
  //     travel: "Nearest airport Jamnagar, connected via railway.",
  //     beneficiary: "Supports wildlife tourism and local businesses.",
  //   },
  //   {
  //     id: 52,
  //     name: "Mount Abu, Rajasthan",
  //     image:
  //       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcBf_hmMNLeA3b-DiRA-BH-MIv4HQujj6Bcw&s",
  //     video:
  //       "https://v.ftcdn.net/16/90/54/42/700_F_1690544278_FbBfGOGB8B9yu2rtHBAR7Qc00ExICnzv_ST.mp4",
  //     details: "The only hill station in Rajasthan, famous for Dilwara Temples.",
  //     travel: "Nearest airport Udaipur, connected via road.",
  //     beneficiary: "Supports temples, hotels, and local economy.",
  //   },
  //   {
  //     id: 53,
  //     name: "Mussoorie, Uttarakhand",
  //     image:
  //       "https://hblimg.mmtcdn.com/content/hubble/img/destimg/mmt/destination/m_Mussorrie_main_tv_destination_img_1_l_639_958.jpg",
  //     video:
  //       "https://v.ftcdn.net/14/31/01/87/700_F_1431018749_aGYTBLCjGUwi9RLDffI23G8ezIbVUGba_ST.mp4",
  //     details:
  //       "Famous as the Queen of Hills, known for its scenic beauty and colonial charm.",
  //     travel:
  //       "Nearest airport is Jolly Grant Airport (Dehradun), well connected via road.",
  //     beneficiary:
  //       "Boosts local temples, hotels, tourism, and the regional economy.",
  //   },
];
