import type { GradeLevel } from "./store.ts";

export interface SeededStudentEntry {
  id: string;
  nisn: string;
  fullName: string;
  gradeLevel: GradeLevel;
  classRoom: string;
  motherNameHash: string;
  scores: Record<string, number>;
}

export const INITIAL_STUDENT_RECORDS: SeededStudentEntry[] = [
  {
    "id": "stu-0142771571",
    "nisn": "0142771571",
    "fullName": "Afifah Humaira",
    "gradeLevel": 7,
    "classRoom": "VII - Asma",
    "motherNameHash": "scrypt$cf8dd9545865a26ae2d5827763db94c5$fd836a20e09f3e665c6b23778afe56acbca35c7ac2de5d2b95a2c7fcf079f3e2",
    "scores": {
      "sub-inf": 82.5
    }
  },
  {
    "id": "stu-0136136834",
    "nisn": "0136136834",
    "fullName": "Aish Afifa Faiha",
    "gradeLevel": 7,
    "classRoom": "VII - Asma",
    "motherNameHash": "scrypt$e838b4ab019672291e65f5f7d772f1a8$9e2df1078c8897a0e1c663693c15b9e3260ed0fb14283c985b5ee0853c310ed4",
    "scores": {
      "sub-inf": 90
    }
  },
  {
    "id": "stu-0137447271",
    "nisn": "0137447271",
    "fullName": "Aisyah Afifah Maulana",
    "gradeLevel": 7,
    "classRoom": "VII - Asma",
    "motherNameHash": "scrypt$a01f0e99b7f3966c220c6602d722946f$4366280dfec42ceae21b81011d61438e1d03ea22f29890ba2a8041360a240f09",
    "scores": {
      "sub-inf": 70
    }
  },
  {
    "id": "stu-0144409004",
    "nisn": "0144409004",
    "fullName": "Aisyah Nabila",
    "gradeLevel": 7,
    "classRoom": "VII - Asma",
    "motherNameHash": "scrypt$0eb0fabf67c64f7c130b4380e2dbc2d8$6cac5a49b04da9060ecd812a7e5df2c2a856ab200ff18de3a190afba44f9db1c",
    "scores": {
      "sub-inf": 65
    }
  },
  {
    "id": "stu-0149425952",
    "nisn": "0149425952",
    "fullName": "Aliqha Naura Ramadhani",
    "gradeLevel": 7,
    "classRoom": "VII - Asma",
    "motherNameHash": "scrypt$86a57f85420bf41e45cea0d304a822f4$2c558297c17dc169275f6c7a978a57e532708643793cf4e4ec4a1500be4486c0",
    "scores": {
      "sub-inf": 77.5
    }
  },
  {
    "id": "stu-0142390102",
    "nisn": "0142390102",
    "fullName": "Alya Khansa Azzahra",
    "gradeLevel": 7,
    "classRoom": "VII - Asma",
    "motherNameHash": "scrypt$c851ffae1c27530f2bcf6cf3735fffee$da714b6a78dec5ab2711a433b22306ac7d164979199d4ffe5117f12a0285e94d",
    "scores": {
      "sub-inf": 82.5
    }
  },
  {
    "id": "stu-0145114274",
    "nisn": "0145114274",
    "fullName": "Anditha Davina Maulidha",
    "gradeLevel": 7,
    "classRoom": "VII - Asma",
    "motherNameHash": "scrypt$1c580cf34cec052e6b0d8f5c4b7f1a75$315077ef568da100fea60577ce5277f578327b0d051996ed86c7ac7e9566c10d",
    "scores": {
      "sub-inf": 62.5
    }
  },
  {
    "id": "stu-0144430617",
    "nisn": "0144430617",
    "fullName": "Annisa syafiqa",
    "gradeLevel": 7,
    "classRoom": "VII - Asma",
    "motherNameHash": "scrypt$4eb1e979e688a5692d6074460ed26222$046c92e7558252916049772591e19fdeaec0864ff660f030204e12c0dc39bd86",
    "scores": {
      "sub-inf": 72.5
    }
  },
  {
    "id": "stu-0136239204",
    "nisn": "0136239204",
    "fullName": "AZRA FARISHA AILA",
    "gradeLevel": 7,
    "classRoom": "VII - Asma",
    "motherNameHash": "scrypt$dae601f207b688d18f2ac5c8df30b4e9$1fb1a1c41ac86e192ba636dbc5065a57ac9f196a37c77df340c695d49f5b029d",
    "scores": {
      "sub-inf": 92.5
    }
  },
  {
    "id": "stu-0136355821",
    "nisn": "0136355821",
    "fullName": "DINDA ADDURRUN NAFFIS",
    "gradeLevel": 7,
    "classRoom": "VII - Asma",
    "motherNameHash": "scrypt$5b61cc524ae26a6ea165211bdfce24c4$34a3d5116bd4f8d6fafab292512afb878c56efe676852071a5c23cb4409eb0e5",
    "scores": {
      "sub-inf": 72.5
    }
  },
  {
    "id": "stu-0142308416",
    "nisn": "0142308416",
    "fullName": "FAHMA DINA KHAIRA",
    "gradeLevel": 7,
    "classRoom": "VII - Asma",
    "motherNameHash": "scrypt$745ae43b79f8e3ab7a9563ba951f9936$2b228ad3519ce3f542479386b1339b4eb92348cc7b50b15caac39d98bcefd48a",
    "scores": {
      "sub-inf": 95
    }
  },
  {
    "id": "stu-0142817287",
    "nisn": "0142817287",
    "fullName": "Hafiza Khaira Lubna Ramadhan",
    "gradeLevel": 7,
    "classRoom": "VII - Asma",
    "motherNameHash": "scrypt$5d4d8611d2ab0fa131a163e8f2d16ade$47f5077657c32f5bc702d6e4f653081589a75d79b12f7c510e5bf2bc1b166277",
    "scores": {
      "sub-inf": 95
    }
  },
  {
    "id": "stu-0132060817",
    "nisn": "0132060817",
    "fullName": "Izzatun Nisa",
    "gradeLevel": 7,
    "classRoom": "VII - Asma",
    "motherNameHash": "scrypt$7abeb0d7a6e7e7816f7613cac2e0b8c0$1f723759997e8fb55eb416f3c944fe8946eabb056cee9e21b7cb0aae272bda64",
    "scores": {
      "sub-inf": 65
    }
  },
  {
    "id": "stu-0137580320",
    "nisn": "0137580320",
    "fullName": "Khansa Ramadhani",
    "gradeLevel": 7,
    "classRoom": "VII - Asma",
    "motherNameHash": "scrypt$f69968449cf70ab05116496b19810831$a42516dcd0cb9b786c6db2ab9a783e67649e0d2571b11436d239fcc2b5721b9d",
    "scores": {
      "sub-inf": 60
    }
  },
  {
    "id": "stu-3143112690",
    "nisn": "3143112690",
    "fullName": "LATIFA SHABIRA",
    "gradeLevel": 7,
    "classRoom": "VII - Asma",
    "motherNameHash": "scrypt$076830d38038734f973b2227adc4c3b6$4379a75126281c6a5a0e390efe6b44f281974d8461179fe98332fdfd14e3796f",
    "scores": {
      "sub-inf": 85
    }
  },
  {
    "id": "stu-0143870612",
    "nisn": "0143870612",
    "fullName": "Maryam Ratifa Gusella",
    "gradeLevel": 7,
    "classRoom": "VII - Asma",
    "motherNameHash": "scrypt$2a82a5d93c2a7444e0ff6b06395ecb86$73406848878aa183f465b74c6c56ccf8f585160f6c995aac3de449e1ef36b8a2",
    "scores": {
      "sub-inf": 75
    }
  },
  {
    "id": "stu-3148661268",
    "nisn": "3148661268",
    "fullName": "NAZHIRA QANITAH",
    "gradeLevel": 7,
    "classRoom": "VII - Asma",
    "motherNameHash": "scrypt$c68f8703db8e91ea3a21c5d1fb04eee7$688cdb59f1e43bb7897658613fcdb160390fc91ba3f1ff8057bbd4b61711abd8",
    "scores": {
      "sub-inf": 47.5
    }
  },
  {
    "id": "stu-3143201297",
    "nisn": "3143201297",
    "fullName": "Raisa Maghfirah",
    "gradeLevel": 7,
    "classRoom": "VII - Asma",
    "motherNameHash": "scrypt$98f3ef3aa90b12355543b5908f85f3fb$a348a6c1a6573ee0aa9bd408545129c9885ff7d160b5eea9637809f6bd9974e5",
    "scores": {
      "sub-inf": 52.5
    }
  },
  {
    "id": "stu-0143806346",
    "nisn": "0143806346",
    "fullName": "RATU SOFIA ALFIANA",
    "gradeLevel": 7,
    "classRoom": "VII - Asma",
    "motherNameHash": "scrypt$451a71a9f36985c4b0bf92e412970520$b49fd8eb614bc14c56ac272b4625701b961e20096d803318b321d50b354e577c",
    "scores": {
      "sub-inf": 62.5
    }
  },
  {
    "id": "stu-3148325383",
    "nisn": "3148325383",
    "fullName": "SHABIYYA HANAGHAITSA",
    "gradeLevel": 7,
    "classRoom": "VII - Asma",
    "motherNameHash": "scrypt$1c786f64b30642410d7c81f8333e73fa$0336f5434d7abfd4e3ac4b89a017d952ffbe6ec4e199ac0f317e7ed729302926",
    "scores": {
      "sub-inf": 62.5
    }
  },
  {
    "id": "stu-0141146026",
    "nisn": "0141146026",
    "fullName": "Shazia Izzatunnisa",
    "gradeLevel": 7,
    "classRoom": "VII - Asma",
    "motherNameHash": "scrypt$613c989a12fd24616680acca9830d372$93af88b36022bcf2c07225d2d782052414bd5ad1b003dbfab7c8c6ff937e5eed",
    "scores": {
      "sub-inf": 90
    }
  },
  {
    "id": "stu-0137270320",
    "nisn": "0137270320",
    "fullName": "Siti Khaliza Amira",
    "gradeLevel": 7,
    "classRoom": "VII - Asma",
    "motherNameHash": "scrypt$304123de45d2db0db89bdafed9b43216$4e3cdb2daf0dc675e5b3ff040dd2abcf2f325f4094afc0ed9f5458a067968320",
    "scores": {
      "sub-inf": 75
    }
  },
  {
    "id": "stu-3134521880",
    "nisn": "3134521880",
    "fullName": "Syarifah Maryam Ihsan",
    "gradeLevel": 7,
    "classRoom": "VII - Asma",
    "motherNameHash": "scrypt$6906beb1a1606b682a022d05354b7822$a42bf21185494a318d77515ac6081f8c9f1a0c25e861c3720309bbcc14a100a4",
    "scores": {
      "sub-inf": 95
    }
  },
  {
    "id": "stu-0145395145",
    "nisn": "0145395145",
    "fullName": "Ulya Fiqhina",
    "gradeLevel": 7,
    "classRoom": "VII - Asma",
    "motherNameHash": "scrypt$5cb182967e2ab71b105bb127c8ff7a2c$5e398a7285136cad8644085561cab5ca1d187a0ffdb2ac8657c98c68d64d4387",
    "scores": {
      "sub-inf": 77.5
    }
  },
  {
    "id": "stu-0146427929",
    "nisn": "0146427929",
    "fullName": "ZAHWA AQEELA",
    "gradeLevel": 7,
    "classRoom": "VII - Asma",
    "motherNameHash": "scrypt$cf7357ea73e2bbd059bce67a9f9f26a7$d35b183d6224e1f9244f5441abd4b9b9a732661b6fd1e8c0be826da86017f1ac",
    "scores": {
      "sub-inf": 92.5
    }
  },
  {
    "id": "stu-3146784265",
    "nisn": "3146784265",
    "fullName": "ZALFA RERI NAQIYA",
    "gradeLevel": 7,
    "classRoom": "VII - Asma",
    "motherNameHash": "scrypt$718cd8e8b7b5b9b468d5e108d6b414c4$9603da63129141910300ff3f21e2081c2704477dd093a76d8496aacbbf5a681f",
    "scores": {
      "sub-inf": 82.5
    }
  },
  {
    "id": "stu-3133235298",
    "nisn": "3133235298",
    "fullName": "ABDUL AZIZ",
    "gradeLevel": 7,
    "classRoom": "VII - Ibnu",
    "motherNameHash": "scrypt$479a5ece57d69a85644d838cd5bac5d5$5e0a55b4b4ac3cc53d477de537e35a13522d421165fbd0756cdf47b31a5446fe",
    "scores": {
      "sub-inf": 85
    }
  },
  {
    "id": "stu-0133450837",
    "nisn": "0133450837",
    "fullName": "Aqil Hanif",
    "gradeLevel": 7,
    "classRoom": "VII - Ibnu",
    "motherNameHash": "scrypt$7cf8ae4918defa8c2ea25d4c4b052708$e5cfd0d46c2393d1fbe5cbc5200bf003dfa48a93c79700e691a0e07af6c612b3",
    "scores": {
      "sub-inf": 100
    }
  },
  {
    "id": "stu-0144153670",
    "nisn": "0144153670",
    "fullName": "Daffa Khalish",
    "gradeLevel": 7,
    "classRoom": "VII - Ibnu",
    "motherNameHash": "scrypt$3b6fef236b4e05c0074d177ec8cc7fcf$bb92877ece148b8cab863198d24f99221d55d210bb9f26cb2026c94659a254d2",
    "scores": {
      "sub-inf": 70
    }
  },
  {
    "id": "stu-0139735924",
    "nisn": "0139735924",
    "fullName": "Ghaizan Rissya Al Rasyid",
    "gradeLevel": 7,
    "classRoom": "VII - Ibnu",
    "motherNameHash": "scrypt$08f4d9634056a04fca3bb3c587821505$1686429c8c573eecca1ed823be888e01fe08d159a4559d239a0d6b29785949f5",
    "scores": {
      "sub-inf": 82.5
    }
  },
  {
    "id": "stu-0149378763",
    "nisn": "0149378763",
    "fullName": "MUHAMMAD AL FAYYAD",
    "gradeLevel": 7,
    "classRoom": "VII - Ibnu",
    "motherNameHash": "scrypt$82718f5af7a1204fcc856f94ed9e97a2$6f6674ac5c09370a832da8e121dec42f728b4fff5fde6f730222976b0a919b31",
    "scores": {
      "sub-inf": 92.5
    }
  },
  {
    "id": "stu-0148436210",
    "nisn": "0148436210",
    "fullName": "MUHAMMAD ALFI RIZKI",
    "gradeLevel": 7,
    "classRoom": "VII - Ibnu",
    "motherNameHash": "scrypt$d66816d74d408f52822ec1f59a7c19ac$ac5cdc5b43225c6114e1eee397f90f701c7db124acbe311de90c0eed97f90ece",
    "scores": {
      "sub-inf": 72.5
    }
  },
  {
    "id": "stu-3149733307",
    "nisn": "3149733307",
    "fullName": "Muhammad Arif Fathin",
    "gradeLevel": 7,
    "classRoom": "VII - Ibnu",
    "motherNameHash": "scrypt$8ea55ee6fc4b453b8699c62b34efc02f$c2408107adf3fc3077bfcf64fd2f8e2b19f086cd7f63a9a528d51d52cd40b103",
    "scores": {
      "sub-inf": 70
    }
  },
  {
    "id": "stu-0133386647",
    "nisn": "0133386647",
    "fullName": "MUHAMMAD DAFIQ HENZU",
    "gradeLevel": 7,
    "classRoom": "VII - Ibnu",
    "motherNameHash": "scrypt$24e38c143f390ea704b7941137f4d2e4$2429cc7e16d55d8c92d65b761e6923bba43fdae6809edf5d5a11fea4b277d826",
    "scores": {
      "sub-inf": 95
    }
  },
  {
    "id": "stu-0133102703",
    "nisn": "0133102703",
    "fullName": "MUHAMMAD DZAKI ASH SIDDIQI",
    "gradeLevel": 7,
    "classRoom": "VII - Ibnu",
    "motherNameHash": "scrypt$e7f14eacecdeb78353ca7273fd4f3637$1bf06b0f7cfb3045e36e17ab525034e9d81976454ec6b096aa2b5e62e7ba24fa",
    "scores": {
      "sub-inf": 42.5
    }
  },
  {
    "id": "stu-0134734998",
    "nisn": "0134734998",
    "fullName": "Muhammad Faiq Al Mumtazy",
    "gradeLevel": 7,
    "classRoom": "VII - Ibnu",
    "motherNameHash": "scrypt$8177206a94c542750ef57be82c3ccb97$ca2df9edbdaa4ecccda727d0cb7f26fc729bd9ca22450dc0afb3fb19bd5ec122",
    "scores": {
      "sub-inf": 75
    }
  },
  {
    "id": "stu-0142719986",
    "nisn": "0142719986",
    "fullName": "Muhammad Fatwa",
    "gradeLevel": 7,
    "classRoom": "VII - Ibnu",
    "motherNameHash": "scrypt$139b56261f98d386e0ff62ff83acb660$4dbdf2c7d4417c5fcb6942067913f02b28d12a7ccb669ab4a4d9b2bbe80ebc89",
    "scores": {
      "sub-inf": 67.5
    }
  },
  {
    "id": "stu-0148693879",
    "nisn": "0148693879",
    "fullName": "MUHAMMAD NAUFAL AL MUHYI",
    "gradeLevel": 7,
    "classRoom": "VII - Ibnu",
    "motherNameHash": "scrypt$f4808571610669bc007e533076f58c7d$f0bbf44f54a35d6df0153127e23d50279e14f0c4fecb28a0984fd8f8c3f55680",
    "scores": {
      "sub-inf": 70
    }
  },
  {
    "id": "stu-0143968392",
    "nisn": "0143968392",
    "fullName": "MUHAMMAD NIZAM AL-FATIH",
    "gradeLevel": 7,
    "classRoom": "VII - Ibnu",
    "motherNameHash": "scrypt$344bdfe01a9ffa0bec1579b6677c7493$9c70a62552f862c64f8915d4b1960497ee4dbd01bb6de9a0eeed8ddb3f29064c",
    "scores": {
      "sub-inf": 72.5
    }
  },
  {
    "id": "stu-0136927636",
    "nisn": "0136927636",
    "fullName": "Muhammad Rafa Zuhair",
    "gradeLevel": 7,
    "classRoom": "VII - Ibnu",
    "motherNameHash": "scrypt$e44d2ae1b7e9a090435b3dffaee554fd$37e142287d657d2eca0e19ab19fb7f4eb294693d437a25e29c562b12237c2ebc",
    "scores": {
      "sub-inf": 100
    }
  },
  {
    "id": "stu-0149009388",
    "nisn": "0149009388",
    "fullName": "Muhammad Raifan Deby Akhira",
    "gradeLevel": 7,
    "classRoom": "VII - Ibnu",
    "motherNameHash": "scrypt$db72706502eee12b1e534c55cbc0959d$a9375aac45e87cd92b2bd31c50675e05d0f688789be707dd7c981fb9640af66f",
    "scores": {
      "sub-inf": 82.5
    }
  },
  {
    "id": "stu-0147460008",
    "nisn": "0147460008",
    "fullName": "MUHAMMAD RAYYAN",
    "gradeLevel": 7,
    "classRoom": "VII - Ibnu",
    "motherNameHash": "scrypt$27e6c005e58608f6a5926eefbb7735b6$5518b85cb03b10c9763a4901d532082541409b9b7c135565f5dd9c765be5efbc",
    "scores": {
      "sub-inf": 67.5
    }
  },
  {
    "id": "stu-0146393828",
    "nisn": "0146393828",
    "fullName": "Muhammad Sahal Afkar",
    "gradeLevel": 7,
    "classRoom": "VII - Ibnu",
    "motherNameHash": "scrypt$72d8959cac208dc0beae81f35012eaf7$3f9a48e95611b1601fe4cbd002bf585861a96d30932c11c835245364cc36d73f",
    "scores": {
      "sub-inf": 77.5
    }
  },
  {
    "id": "stu-3130288266",
    "nisn": "3130288266",
    "fullName": "Muhammad Shafin",
    "gradeLevel": 7,
    "classRoom": "VII - Ibnu",
    "motherNameHash": "scrypt$156e04ee40bcf8293a1e08931b51e31f$2ea2abb4891ec2ae704438e19972b61a51ba6f8cce250442a45af4448a9cdc49",
    "scores": {
      "sub-inf": 100
    }
  },
  {
    "id": "stu-0141168711",
    "nisn": "0141168711",
    "fullName": "Muhammad Syafiq Irhab",
    "gradeLevel": 7,
    "classRoom": "VII - Ibnu",
    "motherNameHash": "scrypt$abf70eebea5c1f152a90f0bf4132d50e$4657527405f657e3e5affa8af22768d32dd88fa8041a5c3c6576055f88ec57fe",
    "scores": {
      "sub-inf": 85
    }
  },
  {
    "id": "stu-0149097997",
    "nisn": "0149097997",
    "fullName": "MUHAMMAD ZAYYID ALFATHAN",
    "gradeLevel": 7,
    "classRoom": "VII - Ibnu",
    "motherNameHash": "scrypt$56e42362aca6e9e669abd40cd5023dc8$f0a56da59f09c4da9c891f6632fa13e9b037d636f53295f20119c0af73577a39",
    "scores": {
      "sub-inf": 85
    }
  },
  {
    "id": "stu-3141248165",
    "nisn": "3141248165",
    "fullName": "MUHAMMAD ZIMRAAN ALFARISYI",
    "gradeLevel": 7,
    "classRoom": "VII - Ibnu",
    "motherNameHash": "scrypt$90abd5ad11fab72b8531bb5a5a700c60$46aaeca8d87ed44fd9892aa3de14c7ef9e3711fe348a71a53b9030dd589ae5ec",
    "scores": {
      "sub-inf": 72.5
    }
  },
  {
    "id": "stu-0149733981",
    "nisn": "0149733981",
    "fullName": "MUNTADHAR AL HAKIM",
    "gradeLevel": 7,
    "classRoom": "VII - Ibnu",
    "motherNameHash": "scrypt$1fbf0e60c4edeb2ac56749442c1f9a8a$fb598b403768ca44444983817e3f4f57ff5632089d50f075d42891d73a1bd9c1",
    "scores": {
      "sub-inf": 80
    }
  },
  {
    "id": "stu-0144386686",
    "nisn": "0144386686",
    "fullName": "RAYYANSYAH AL-GHAFAR",
    "gradeLevel": 7,
    "classRoom": "VII - Ibnu",
    "motherNameHash": "scrypt$157be641b2f79bc97ad2abced73e2aeb$c5b19a1c4993643047dc20dac227d9ff5ded529f149a810654522f5c40b6ef09",
    "scores": {
      "sub-inf": 42.5
    }
  },
  {
    "id": "stu-0132955879",
    "nisn": "0132955879",
    "fullName": "Shiddiq Al Aula",
    "gradeLevel": 7,
    "classRoom": "VII - Ibnu",
    "motherNameHash": "scrypt$60bc0b85ea104cde02349474e6b09ba6$eb7b21cce66dc46df4a6bd37ab13eaac97673d85c1c37a266d6602bf534d53d9",
    "scores": {
      "sub-inf": 90
    }
  },
  {
    "id": "stu-0127113250",
    "nisn": "0127113250",
    "fullName": "Aafiya Zahra",
    "gradeLevel": 8,
    "classRoom": "VIII - Sumayyah",
    "motherNameHash": "scrypt$531e5e27ec6257312c55dc053ef649f4$283895bc5abcc9b534ae9f75ed90901b9b66679676bd8259f9a8cfc6d9e5b3b4",
    "scores": {
      "sub-inf": 85,
      "sub-wp": 62.5
    }
  },
  {
    "id": "stu-3132715668",
    "nisn": "3132715668",
    "fullName": "Adifa Rahma Syabina",
    "gradeLevel": 8,
    "classRoom": "VIII - Sumayyah",
    "motherNameHash": "scrypt$39e67c5eda02b94f0f20509c304be137$ba62827368a0fbb10f3d2909414f2897c6959e7e4bdcb736119f0e40974cb110",
    "scores": {
      "sub-inf": 75,
      "sub-wp": 85
    }
  },
  {
    "id": "stu-3136403113",
    "nisn": "3136403113",
    "fullName": "AZRA ZAHIRA",
    "gradeLevel": 8,
    "classRoom": "VIII - Sumayyah",
    "motherNameHash": "scrypt$52d06ac4ec42e0b4b7a74b6a0037902f$9f4c9906000e53d0a1dfe4305763d782a23c44ec7256e5eeb00b212d109e18c4",
    "scores": {
      "sub-inf": 50,
      "sub-wp": 55
    }
  },
  {
    "id": "stu-0123105028",
    "nisn": "0123105028",
    "fullName": "Chayra Aqyla Taqiyya",
    "gradeLevel": 8,
    "classRoom": "VIII - Sumayyah",
    "motherNameHash": "scrypt$27eb880ac5f1af7174a4aba8202610e4$a7377f0a971eeba7df3dae36c91ca0cf6467e01a1c424a633c8cc84772f06700",
    "scores": {
      "sub-inf": 65,
      "sub-wp": 67.5
    }
  },
  {
    "id": "stu-0127011085",
    "nisn": "0127011085",
    "fullName": "Esha Naifa Ausi",
    "gradeLevel": 8,
    "classRoom": "VIII - Sumayyah",
    "motherNameHash": "scrypt$d1f34413938c56a75ec57b3e8323c5d1$f66ffda90e4a0354d5583051fa80d350014194dd9693cc12de51723d486304d2",
    "scores": {
      "sub-inf": 65,
      "sub-wp": 45
    }
  },
  {
    "id": "stu-3128819944",
    "nisn": "3128819944",
    "fullName": "Falisha Ufaira Yusuf",
    "gradeLevel": 8,
    "classRoom": "VIII - Sumayyah",
    "motherNameHash": "scrypt$f39a4e5fb76aee5db59c17b79c2328a1$06e6f811ddc8e8103ab37a61b25bbf5d79f1db08344a6bc90cb976ae58dc16aa",
    "scores": {
      "sub-inf": 67.5,
      "sub-wp": 55
    }
  },
  {
    "id": "stu-0132480924",
    "nisn": "0132480924",
    "fullName": "Farisha Nuha Assyaurah",
    "gradeLevel": 8,
    "classRoom": "VIII - Sumayyah",
    "motherNameHash": "scrypt$cc544e53bf5cc05e0f6b2d41f6ce2734$43ca709b5890cd22856e0102a8c8cb60d5a85684fdf0a69f247d8f3ba01d63d8",
    "scores": {
      "sub-inf": 70,
      "sub-wp": 57.5
    }
  },
  {
    "id": "stu-3130959699",
    "nisn": "3130959699",
    "fullName": "FATIMAH AZ-ZAHRA HELMI",
    "gradeLevel": 8,
    "classRoom": "VIII - Sumayyah",
    "motherNameHash": "scrypt$67ff61d7775e7340360a56bd1355b540$b902cf8576623e5daaf5bf01ea880f8a0b4a3f7d91893e59b256ddb31339e119",
    "scores": {
      "sub-inf": 82.5,
      "sub-wp": 82.5
    }
  },
  {
    "id": "stu-0123915161",
    "nisn": "0123915161",
    "fullName": "Hani Syakira",
    "gradeLevel": 8,
    "classRoom": "VIII - Sumayyah",
    "motherNameHash": "scrypt$cb0607ebb8af4955ac63226490f85578$a17b21edd865ab25e6a3c2766c9c115897e363f0377863335cc4396f28f84f6d",
    "scores": {
      "sub-inf": 70,
      "sub-wp": 67.5
    }
  },
  {
    "id": "stu-0138806835",
    "nisn": "0138806835",
    "fullName": "Khadziya Rafani Sakhi",
    "gradeLevel": 8,
    "classRoom": "VIII - Sumayyah",
    "motherNameHash": "scrypt$40753b52848c68c28c3f5f4d8c1e9866$29f2aeed0f15cedbc9b1c69f53b1d4f921d3d5abd81d81617c12133a10a3daa4",
    "scores": {
      "sub-inf": 65,
      "sub-wp": 60
    }
  },
  {
    "id": "stu-0134398082",
    "nisn": "0134398082",
    "fullName": "Kinara Letisya",
    "gradeLevel": 8,
    "classRoom": "VIII - Sumayyah",
    "motherNameHash": "scrypt$5ba4ec696f2c055fb7f88206e3e58e15$88d7e400a2c1527bd3dbc462df45d92269531a045266b7ef37500e2b998c788d",
    "scores": {
      "sub-inf": 60,
      "sub-wp": 82.5
    }
  },
  {
    "id": "stu-0131655186",
    "nisn": "0131655186",
    "fullName": "Nadhifa Syakira Nashar",
    "gradeLevel": 8,
    "classRoom": "VIII - Sumayyah",
    "motherNameHash": "scrypt$d15ea348e95732a16effa0fed2643473$ec40fe9c826e1661cf1d3e7d66ba0457b8fc73aac09bf688f1982fd8493510a0",
    "scores": {
      "sub-inf": 65,
      "sub-wp": 62.5
    }
  },
  {
    "id": "stu-0138282685",
    "nisn": "0138282685",
    "fullName": "Naiza Rizkina",
    "gradeLevel": 8,
    "classRoom": "VIII - Sumayyah",
    "motherNameHash": "scrypt$02a015dfb4ff3fa5fc95211c3a4177b4$d8930cfac40a4b848f65b47dbc6076535e6f2b28a2914f7799943139cd463127",
    "scores": {
      "sub-inf": 62.5,
      "sub-wp": 52.5
    }
  },
  {
    "id": "stu-2128129387",
    "nisn": "2128129387",
    "fullName": "QONITA TIMORA",
    "gradeLevel": 8,
    "classRoom": "VIII - Sumayyah",
    "motherNameHash": "scrypt$4fc88afda056b041af8279bce65f68ca$3f5d9f014ef70524e4e2651b05645ca4dd4f825af26ee553a7f4f219c2a115d4",
    "scores": {
      "sub-inf": 77.5,
      "sub-wp": 85
    }
  },
  {
    "id": "stu-0138475810",
    "nisn": "0138475810",
    "fullName": "QORY ILMI FASA",
    "gradeLevel": 8,
    "classRoom": "VIII - Sumayyah",
    "motherNameHash": "scrypt$af3e48822d6d7df7cd9e0f66ac697268$c80b63519922d187686a52ea3c96c73dfbbbdc88dfa5b3b0a997b169ab6c6c04",
    "scores": {
      "sub-inf": 60,
      "sub-wp": 62.5
    }
  },
  {
    "id": "stu-0125247450",
    "nisn": "0125247450",
    "fullName": "Salwa Athaya",
    "gradeLevel": 8,
    "classRoom": "VIII - Sumayyah",
    "motherNameHash": "scrypt$32bdcd102568263287c31e17878e886b$521521d24ea8ab9c508f8bf4a1c5df2b53a597507a65bd543fafd337ea6a8b25",
    "scores": {
      "sub-inf": 80,
      "sub-wp": 90
    }
  },
  {
    "id": "stu-3138262097",
    "nisn": "3138262097",
    "fullName": "SHOFIE SALSABILA",
    "gradeLevel": 8,
    "classRoom": "VIII - Sumayyah",
    "motherNameHash": "scrypt$5b45a1e5a972296abf5275b5995db696$13f187c0bc0d14528a486eed8367ccc982df989b23dfe0b0c28df9b72062cd1d",
    "scores": {
      "sub-inf": 72.5,
      "sub-wp": 80
    }
  },
  {
    "id": "stu-0135894886",
    "nisn": "0135894886",
    "fullName": "ZAHWA SYAFIA NAIRA",
    "gradeLevel": 8,
    "classRoom": "VIII - Sumayyah",
    "motherNameHash": "scrypt$db2cb9c7d7d35aaa929c663876ac7aad$3f4173ad06b6a2a1fb5556eda57907687d15af3de657bf4d817e9935e1fd0531",
    "scores": {
      "sub-inf": 67.5,
      "sub-wp": 65
    }
  },
  {
    "id": "stu-2131805299",
    "nisn": "2131805299",
    "fullName": "Zalfa Afiqah Rahman",
    "gradeLevel": 8,
    "classRoom": "VIII - Sumayyah",
    "motherNameHash": "scrypt$181d5d39e29ca0b1f0b84a8a95c594f0$9c8c29aff76cd66d0fd5afa02a97bb4e7a66c2c0808e9a7c5443f8a5453fde1a",
    "scores": {
      "sub-inf": 47.5,
      "sub-wp": 57.5
    }
  },
  {
    "id": "stu-0124067343",
    "nisn": "0124067343",
    "fullName": "Zhafira Inayah",
    "gradeLevel": 8,
    "classRoom": "VIII - Sumayyah",
    "motherNameHash": "scrypt$c3c1637f6b11e0e437fe8d3a50ec154d$5f4910937f2637610eba23279906601c4a2caca8b67e5fa9e0804dd8ee606360",
    "scores": {
      "sub-inf": 82.5,
      "sub-wp": 85
    }
  },
  {
    "id": "stu-0135878094",
    "nisn": "0135878094",
    "fullName": "Ahmad Kaisan",
    "gradeLevel": 8,
    "classRoom": "VIII - Ubay",
    "motherNameHash": "scrypt$91e0c45d659d04f998f038d4e5613168$22923be13ef1392757809568c1534b12d93460e8c3690103a542dc0f3d852341",
    "scores": {
      "sub-inf": 52.5,
      "sub-wp": 50
    }
  },
  {
    "id": "stu-3124122046",
    "nisn": "3124122046",
    "fullName": "Ammar Khadafi",
    "gradeLevel": 8,
    "classRoom": "VIII - Ubay",
    "motherNameHash": "scrypt$c40035efc2b6035870a6069d87eb4d20$9b2739ac8ef496a7a59861da84dab9980eb72242472ae61ea6c75ad9b6dc6b96",
    "scores": {
      "sub-inf": 55,
      "sub-wp": 50
    }
  },
  {
    "id": "stu-0136157813",
    "nisn": "0136157813",
    "fullName": "Aufar Al Fatih",
    "gradeLevel": 8,
    "classRoom": "VIII - Ubay",
    "motherNameHash": "scrypt$548c22e44699f858613d5c1b25a978ad$40573f3e18e1e2d0afd4769ba682bda0f900b6a8e67393b25b96d4beff2cc7f2",
    "scores": {
      "sub-inf": 70,
      "sub-wp": 52.5
    }
  },
  {
    "id": "stu-0138804948",
    "nisn": "0138804948",
    "fullName": "AULFITLAH MAYDAY USHALLI",
    "gradeLevel": 8,
    "classRoom": "VIII - Ubay",
    "motherNameHash": "scrypt$3b2313c38cbcba735c65754cb140db7c$990af37891f628e22f98957eb0d66ac45bd21ef497347404b944a5ee414de7a9",
    "scores": {
      "sub-inf": 62.5,
      "sub-wp": 77.5
    }
  },
  {
    "id": "stu-0123799474",
    "nisn": "0123799474",
    "fullName": "Aulia Maulana",
    "gradeLevel": 8,
    "classRoom": "VIII - Ubay",
    "motherNameHash": "scrypt$6624f9dbeb3aeac16262d08e4f3e25eb$b150b073ff3ca35b13a9c441ee52475daede3ea7847d9f7f6f82d3dfce12ab54",
    "scores": {
      "sub-inf": 47.5,
      "sub-wp": 52.5
    }
  },
  {
    "id": "stu-0137643559",
    "nisn": "0137643559",
    "fullName": "Fabian Azkanul Arsyad",
    "gradeLevel": 8,
    "classRoom": "VIII - Ubay",
    "motherNameHash": "scrypt$fdfa83fc3c2acef93b8b84f9213dbd67$57d244c65b49a0b27310df95b7537ff4df9ab4046679b6a5775defb365c3d775",
    "scores": {
      "sub-inf": 67.5,
      "sub-wp": 62.5
    }
  },
  {
    "id": "stu-3123806505",
    "nisn": "3123806505",
    "fullName": "M. Zahwan Athaurrahman",
    "gradeLevel": 8,
    "classRoom": "VIII - Ubay",
    "motherNameHash": "scrypt$8478c7406e85f7c67ee4b96d77137ef1$1064bff2cb13317c0e255356c2eb223df21e075476a80f7ba1acffa23eb38cbb",
    "scores": {
      "sub-inf": 75,
      "sub-wp": 72.5
    }
  },
  {
    "id": "stu-0132824305",
    "nisn": "0132824305",
    "fullName": "Maulana Fazlurrahman",
    "gradeLevel": 8,
    "classRoom": "VIII - Ubay",
    "motherNameHash": "scrypt$dee5bc102b3f02b127d157183108ca35$a45dd4ce99e4bf93cf20b45515e15a834672beea64ade19dbb74fe3d88bf4e21",
    "scores": {
      "sub-inf": 45,
      "sub-wp": 30
    }
  },
  {
    "id": "stu-0139780539",
    "nisn": "0139780539",
    "fullName": "Maulana Pratama",
    "gradeLevel": 8,
    "classRoom": "VIII - Ubay",
    "motherNameHash": "scrypt$668b0336f85b5f8c5e72c942448056d8$6aec5f37a7113a65c2a3d9f1af9eb249a1fc82144a0ea48ba9f5f01ac87f0e31",
    "scores": {
      "sub-inf": 40,
      "sub-wp": 10
    }
  },
  {
    "id": "stu-0137793357",
    "nisn": "0137793357",
    "fullName": "Muazzam Alfatih",
    "gradeLevel": 8,
    "classRoom": "VIII - Ubay",
    "motherNameHash": "scrypt$e9720c1393a806666d0b173501879a0c$949ccafeefc577211b3ba024fa885a1a8fe3556f70c6f4ee3e27e679d39edd88",
    "scores": {
      "sub-inf": 77.5,
      "sub-wp": 57.5
    }
  },
  {
    "id": "stu-3131495388",
    "nisn": "3131495388",
    "fullName": "Muhammad Abidzar Alghifari",
    "gradeLevel": 8,
    "classRoom": "VIII - Ubay",
    "motherNameHash": "scrypt$52f8387909319401030324eed5b0f99f$376f536f3161177a6791145fe75c11f745002f32ecc55bb521432cd4a6d0801b",
    "scores": {
      "sub-inf": 65,
      "sub-wp": 60
    }
  },
  {
    "id": "stu-0126928402",
    "nisn": "0126928402",
    "fullName": "Muhammad Adrian Shamil",
    "gradeLevel": 8,
    "classRoom": "VIII - Ubay",
    "motherNameHash": "scrypt$383dcc9c675f58938a4d86b230db5be7$3dac28986a88d49b30b2628d3aeb1c058a13328f2dcef3e0f4bf838a931b7b11",
    "scores": {
      "sub-inf": 100,
      "sub-wp": 90
    }
  },
  {
    "id": "stu-0136780107",
    "nisn": "0136780107",
    "fullName": "Muhammad Afif Al'abid",
    "gradeLevel": 8,
    "classRoom": "VIII - Ubay",
    "motherNameHash": "scrypt$01748a4ae9fad81e3c7cc78385bd9511$a8c6ab7e8e9588d1dd38f781838d545a209564c7a605d01f0505851fc9816d38",
    "scores": {
      "sub-inf": 57.5,
      "sub-wp": 55
    }
  },
  {
    "id": "stu-3138466585",
    "nisn": "3138466585",
    "fullName": "MUHAMMAD AL FARUQ",
    "gradeLevel": 8,
    "classRoom": "VIII - Ubay",
    "motherNameHash": "scrypt$a3530e3aab616f0b39b9879c2b9fa16f$f98c5f184bd037e2ad1b8891c901d66bdf603932dceb4288c48910a60cc8dceb",
    "scores": {
      "sub-inf": 55,
      "sub-wp": 52.5
    }
  },
  {
    "id": "stu-0136119986",
    "nisn": "0136119986",
    "fullName": "Muhammad Aufar Azizi",
    "gradeLevel": 8,
    "classRoom": "VIII - Ubay",
    "motherNameHash": "scrypt$f99209105959cc27c5034995ae34c7f7$5e2ed5f53f3f1c395f22279adc0a156507234bc393e8b46e3c4d910ec9310445",
    "scores": {
      "sub-inf": 72.5,
      "sub-wp": 72.5
    }
  },
  {
    "id": "stu-3130632154",
    "nisn": "3130632154",
    "fullName": "MUHAMMAD FARRAS AZKA",
    "gradeLevel": 8,
    "classRoom": "VIII - Ubay",
    "motherNameHash": "scrypt$d97fa3b6f3e909fc764b6d6515a755f8$8337a3f49c379f1f6a0ba07df45598f293cdf9db5fc786c727dcd674f6b9a1e7",
    "scores": {
      "sub-inf": 97.5,
      "sub-wp": 92.5
    }
  },
  {
    "id": "stu-0132047068",
    "nisn": "0132047068",
    "fullName": "Muhammad Izzan Al-Qarary",
    "gradeLevel": 8,
    "classRoom": "VIII - Ubay",
    "motherNameHash": "scrypt$079d7e76ba199d61ee4178f2a4227e42$867d07cc6852e64df16864e2e65019d565ccead969757d288447762469b31af8",
    "scores": {
      "sub-inf": 85,
      "sub-wp": 67.5
    }
  },
  {
    "id": "stu-2123792820",
    "nisn": "2123792820",
    "fullName": "Muhammad Khalifatul Azka",
    "gradeLevel": 8,
    "classRoom": "VIII - Ubay",
    "motherNameHash": "scrypt$fee24f851968751247a13b22193518b6$3dc92bc1b6d473c866836ca0632166c124b83e9ae30ac40d97abd8653e6ff679",
    "scores": {
      "sub-inf": 42.5,
      "sub-wp": 37.5
    }
  },
  {
    "id": "stu-2123343287",
    "nisn": "2123343287",
    "fullName": "Muhammad Naufal",
    "gradeLevel": 8,
    "classRoom": "VIII - Ubay",
    "motherNameHash": "scrypt$3f02d8088926e47a70c458d47b0502b5$0be7807332f914d90d7ae5a93c3b035bd11b83459cd8ed3498feea04dc1bf6d3",
    "scores": {
      "sub-inf": 67.5,
      "sub-wp": 65
    }
  },
  {
    "id": "stu-3139426177",
    "nisn": "3139426177",
    "fullName": "Muhammad Rafif Mirza",
    "gradeLevel": 8,
    "classRoom": "VIII - Ubay",
    "motherNameHash": "scrypt$f7824584740d19600b485e78be3c09f9$fedfb7e2c9133ff7d5ac8e8707dcd01fc29b55fb9fc9f8b9cb68c57e3db4490f",
    "scores": {
      "sub-inf": 52.5,
      "sub-wp": 50
    }
  },
  {
    "id": "stu-0133766102",
    "nisn": "0133766102",
    "fullName": "Muhammad Rafkal Alrizki",
    "gradeLevel": 8,
    "classRoom": "VIII - Ubay",
    "motherNameHash": "scrypt$91f15696e69a47c7b5b48ed88e4a17c0$abc0c7f683bc879a10a1dffcdb5d72a36d3733a77b7dcdce084a169f9dbf8899",
    "scores": {
      "sub-inf": 52.5,
      "sub-wp": 50
    }
  },
  {
    "id": "stu-0133670836",
    "nisn": "0133670836",
    "fullName": "Muhammad Raihan Al Farisi",
    "gradeLevel": 8,
    "classRoom": "VIII - Ubay",
    "motherNameHash": "scrypt$c64e0439960d9b59044ee4f3f9f5808e$09900e8d754b121fb084f7fa1978aae11386a048b1998bc795f5c2846bc0c515",
    "scores": {
      "sub-inf": 65,
      "sub-wp": 65
    }
  },
  {
    "id": "stu-0124065051",
    "nisn": "0124065051",
    "fullName": "Rafiq Assyauqie",
    "gradeLevel": 8,
    "classRoom": "VIII - Ubay",
    "motherNameHash": "scrypt$2ae13b124c41d6134abb1e15036eb465$004163884de5882f5a8676d2630a7cdfcd55e70816e07a60c7f9123e1b1306da",
    "scores": {
      "sub-inf": 85,
      "sub-wp": 82.5
    }
  },
  {
    "id": "stu-0127602022",
    "nisn": "0127602022",
    "fullName": "RAYYAN MAULANA",
    "gradeLevel": 8,
    "classRoom": "VIII - Ubay",
    "motherNameHash": "scrypt$0144e5d30215ec700546e595a39fb93a$e294436a684fb612180165eea6dfd7c228c00f382e2d74ea1589b54db5ace482",
    "scores": {
      "sub-inf": 90,
      "sub-wp": 85
    }
  },
  {
    "id": "stu-3121723142",
    "nisn": "3121723142",
    "fullName": "SAMIH GOZI NASUTION",
    "gradeLevel": 8,
    "classRoom": "VIII - Ubay",
    "motherNameHash": "scrypt$b3eb87ddf4e44b5e03ffc61b79d0c8fb$2e6ec699fc685a9884acd21e70577ab1dec04bb1c80aa07730f6d2762a6cde3c",
    "scores": {
      "sub-inf": 70,
      "sub-wp": 70
    }
  },
  {
    "id": "stu-3131112964",
    "nisn": "3131112964",
    "fullName": "Umar Sabiq",
    "gradeLevel": 8,
    "classRoom": "VIII - Ubay",
    "motherNameHash": "scrypt$159345440d74e4ba3e076259b0ddb4e7$1d441027d7ffc876a30c1dc7d1996386e28fec855571474f0f0d849f69fee29c",
    "scores": {
      "sub-inf": 77.5,
      "sub-wp": 77.5
    }
  },
  {
    "id": "stu-3122937478",
    "nisn": "3122937478",
    "fullName": "Ziyad Syathir Shah Zulwi",
    "gradeLevel": 8,
    "classRoom": "VIII - Ubay",
    "motherNameHash": "scrypt$8839e0a5075fdbb63ea1deee2e28eeee$8df6d9ff40fec4270340453c9b682b54b063763717de89e7743ba78199f4ed69",
    "scores": {
      "sub-inf": 87.5,
      "sub-wp": 85
    }
  },
  {
    "id": "stu-3114909122",
    "nisn": "3114909122",
    "fullName": "ANISA SAHIL",
    "gradeLevel": 9,
    "classRoom": "IX - Khaula",
    "motherNameHash": "scrypt$42c761bb36e2b49580021be119a1f158$c23b2ce8c600f6a1e36f476dbd30894955109c6a13ed5e93b9f53961945ef4a3",
    "scores": {
      "sub-inf": 30,
      "sub-wp": 35
    }
  },
  {
    "id": "stu-3126518839",
    "nisn": "3126518839",
    "fullName": "AULIFA LADHZU USHALLI",
    "gradeLevel": 9,
    "classRoom": "IX - Khaula",
    "motherNameHash": "scrypt$76a12cf4a71144ffe55ba63bf8b84e45$c2c1a48cd4af37664b8a607920b1efe76e333b7403b31fd976c0fc9c447783b4",
    "scores": {
      "sub-inf": 45,
      "sub-wp": 45
    }
  },
  {
    "id": "stu-0122769649",
    "nisn": "0122769649",
    "fullName": "Faiqatunnisa Zulkarnain",
    "gradeLevel": 9,
    "classRoom": "IX - Khaula",
    "motherNameHash": "scrypt$40b635ebc352b04e98a4295327330564$2e0b9871e3f647f312d300092b636a9f0d0facced358586560bbaa3f3735306c",
    "scores": {
      "sub-inf": 72.5,
      "sub-wp": 67.5
    }
  },
  {
    "id": "stu-0127828796",
    "nisn": "0127828796",
    "fullName": "Faizatunnisa Zulkarnain",
    "gradeLevel": 9,
    "classRoom": "IX - Khaula",
    "motherNameHash": "scrypt$ede029a7abae55846e7b5e58a2519fc7$8d7ffcbb86f05cf5f50429d32643d5c7bbd78d9e329102f382b09ad8495f0f59",
    "scores": {
      "sub-inf": 80,
      "sub-wp": 90
    }
  },
  {
    "id": "stu-0128170525",
    "nisn": "0128170525",
    "fullName": "Fazila Ahmad",
    "gradeLevel": 9,
    "classRoom": "IX - Khaula",
    "motherNameHash": "scrypt$8d3bf8f15023ac8643e951f603453867$163c0f0116be72e332d6d6e2e43e594543beb26c271ee50d12a273cbfa57ebba",
    "scores": {
      "sub-inf": 70,
      "sub-wp": 82.5
    }
  },
  {
    "id": "stu-0124256402",
    "nisn": "0124256402",
    "fullName": "HAFIZATHUL ZAHRA",
    "gradeLevel": 9,
    "classRoom": "IX - Khaula",
    "motherNameHash": "scrypt$329644df846edbe18f421dc6b62925a9$a2be525ea22321dfcf5f394b21e79bca5098048fac0ae7e2941709aea3e3dc98",
    "scores": {
      "sub-inf": 62.5,
      "sub-wp": 87.5
    }
  },
  {
    "id": "stu-0115384442",
    "nisn": "0115384442",
    "fullName": "JIHAN ZAHIRA TALITA",
    "gradeLevel": 9,
    "classRoom": "IX - Khaula",
    "motherNameHash": "scrypt$3129f7f31992d533d7836d12c77ebf37$2b0d44d815e3a4dc401aa0691e6666b5d67829a48bbb2d5f8705f56fabcb2e2e",
    "scores": {
      "sub-inf": 72.5,
      "sub-wp": 70
    }
  },
  {
    "id": "stu-0122581515",
    "nisn": "0122581515",
    "fullName": "KAYLA NAFISA HANIF",
    "gradeLevel": 9,
    "classRoom": "IX - Khaula",
    "motherNameHash": "scrypt$f71c3f94c6b5b5a9fe0b2bcb4bd459a1$4901b1f74d3afefcd988a1063eecf98f3738a1c77bcb2b95d62e8f82e7a7c402",
    "scores": {
      "sub-inf": 100,
      "sub-wp": 100
    }
  },
  {
    "id": "stu-0121343422",
    "nisn": "0121343422",
    "fullName": "Kaysa Authari",
    "gradeLevel": 9,
    "classRoom": "IX - Khaula",
    "motherNameHash": "scrypt$d12fe5046dd29c0d82243546fec76012$42104cbadf8c6a266fa9b25d62027fb265db392b861bdc326467437668c5891b",
    "scores": {
      "sub-inf": 55,
      "sub-wp": 40
    }
  },
  {
    "id": "stu-0129668326",
    "nisn": "0129668326",
    "fullName": "Kiswa Nafisa Elzuarni",
    "gradeLevel": 9,
    "classRoom": "IX - Khaula",
    "motherNameHash": "scrypt$13787907593aeb3f9cd3574f917d7b84$dc22896112233af283eff5af7396bc5ac66a35e7c1c93d6deda685267f956968",
    "scores": {
      "sub-inf": 82.5,
      "sub-wp": 80
    }
  },
  {
    "id": "stu-0123439614",
    "nisn": "0123439614",
    "fullName": "Marwah Nazeera",
    "gradeLevel": 9,
    "classRoom": "IX - Khaula",
    "motherNameHash": "scrypt$3445f900bc2c5337b19015410f31812b$6f0ed1860b842a66d33ee1bbab4a94feefce15c3857d9226884bd0de9653136a",
    "scores": {
      "sub-inf": 60,
      "sub-wp": 60
    }
  },
  {
    "id": "stu-0122854938",
    "nisn": "0122854938",
    "fullName": "Nabila Anindita Azzahra",
    "gradeLevel": 9,
    "classRoom": "IX - Khaula",
    "motherNameHash": "scrypt$3377af19c4970db1ec4b1f364b21b3cb$8f3e7e4fab7e17026db7bcb56bdc96182016c6d7f7ea1696ac5d3456df18506d",
    "scores": {
      "sub-inf": 65,
      "sub-wp": 85
    }
  },
  {
    "id": "stu-0123377918",
    "nisn": "0123377918",
    "fullName": "Naiya Khansa Azzahra",
    "gradeLevel": 9,
    "classRoom": "IX - Khaula",
    "motherNameHash": "scrypt$1a471460658646a88853f6f23db0ec0a$2d8beb2f21ba999b0861f8d9ec4fd282479773a5d15b28d260857c8a9217216d",
    "scores": {
      "sub-inf": 32.5,
      "sub-wp": 55
    }
  },
  {
    "id": "stu-0119398955",
    "nisn": "0119398955",
    "fullName": "NAJLAA AISYARANI",
    "gradeLevel": 9,
    "classRoom": "IX - Khaula",
    "motherNameHash": "scrypt$28ba11c4b19e9fdef09b99bc6b4f49cd$6a7842285e490722f548172e7abbd736999f57ffd88305d746787c5ebebe3220",
    "scores": {
      "sub-inf": 72.5,
      "sub-wp": 60
    }
  },
  {
    "id": "stu-0119473183",
    "nisn": "0119473183",
    "fullName": "Nidaul Khaira",
    "gradeLevel": 9,
    "classRoom": "IX - Khaula",
    "motherNameHash": "scrypt$4928ec9b9083de6ce2ab46a3b1314575$fd3a0f226556271a5449b07be87f883add9752ae6c5f87e986739cb3e4f54bf6",
    "scores": {
      "sub-inf": 65,
      "sub-wp": 60
    }
  },
  {
    "id": "stu-0123171784",
    "nisn": "0123171784",
    "fullName": "Nikman Nashira Laiyina",
    "gradeLevel": 9,
    "classRoom": "IX - Khaula",
    "motherNameHash": "scrypt$9850654feecd2d49ac936f3c479f16b9$b71c166a5d6dad830760d728ed510bec1f47b4ce6fedc1e594e0a09fcc8046eb",
    "scores": {
      "sub-inf": 87.5,
      "sub-wp": 67.5
    }
  },
  {
    "id": "stu-0124434486",
    "nisn": "0124434486",
    "fullName": "QANITA NASHIHAH",
    "gradeLevel": 9,
    "classRoom": "IX - Khaula",
    "motherNameHash": "scrypt$7fa4fae4b5126ad25d0a431486b8d021$c9f177fd90906996c53d76570e7c4620e01bccba23da23ea76df7604ffb50e23",
    "scores": {
      "sub-inf": 72.5,
      "sub-wp": 65
    }
  },
  {
    "id": "stu-3123251325",
    "nisn": "3123251325",
    "fullName": "Qonitah Zalfa",
    "gradeLevel": 9,
    "classRoom": "IX - Khaula",
    "motherNameHash": "scrypt$93f61ec42f857813f952a4ff8c1f47be$2b418523b2a7f049988dc1c18278eea4ef91ba5632942314010a80c0baffdd20",
    "scores": {
      "sub-inf": 37.5,
      "sub-wp": 47.5
    }
  },
  {
    "id": "stu-0122911364",
    "nisn": "0122911364",
    "fullName": "Safa Nafeeza",
    "gradeLevel": 9,
    "classRoom": "IX - Khaula",
    "motherNameHash": "scrypt$aea259d1bb2dd3a875e3e4259e64ce9c$415442c203b936acb7462766be3dfc9a7802f836cf35d8ce425733a03cb9f7b6",
    "scores": {
      "sub-inf": 72.5,
      "sub-wp": 52.5
    }
  },
  {
    "id": "stu-2129660582",
    "nisn": "2129660582",
    "fullName": "Sitti Fatima Khairunnisa",
    "gradeLevel": 9,
    "classRoom": "IX - Khaula",
    "motherNameHash": "scrypt$9613fca6167ea99e251c84d88c1aba44$ddd27df5503dbe56b46987a757cf50e0031d7a5244e25c2f22e048354c74aab5",
    "scores": {
      "sub-inf": 72.5,
      "sub-wp": 80
    }
  },
  {
    "id": "stu-0125034217",
    "nisn": "0125034217",
    "fullName": "Syamila Fatima Allathifa",
    "gradeLevel": 9,
    "classRoom": "IX - Khaula",
    "motherNameHash": "scrypt$2455f962910ea74f7872ee4a360dd714$1b1e08b992f54b39e9274995db604487b5bc1cdb4a973aed2cb1a9e7a5aa7094",
    "scores": {
      "sub-inf": 72.5,
      "sub-wp": 75
    }
  },
  {
    "id": "stu-0122958467",
    "nisn": "0122958467",
    "fullName": "SYIFA IZZATUNNISA",
    "gradeLevel": 9,
    "classRoom": "IX - Khaula",
    "motherNameHash": "scrypt$45bc8c86d08dcf56f77da2364a4ffcfc$e055b2241be09c1310d36af782593b12b02c810dbcfded52da837a73039a4a33",
    "scores": {
      "sub-inf": 77.5,
      "sub-wp": 55
    }
  },
  {
    "id": "stu-0125710113",
    "nisn": "0125710113",
    "fullName": "Al-Amin Abdurrahim",
    "gradeLevel": 9,
    "classRoom": "IX - Zubair",
    "motherNameHash": "scrypt$b65b9697acf602eca936310e7a80d8d8$3aeece11faa45db5c8abc907d33ef81e4ac06922c3c2c8936403d2c42c1ce8cb",
    "scores": {
      "sub-inf": 27.5,
      "sub-wp": 30
    }
  },
  {
    "id": "stu-3127821778",
    "nisn": "3127821778",
    "fullName": "ALIF AL-FATA",
    "gradeLevel": 9,
    "classRoom": "IX - Zubair",
    "motherNameHash": "scrypt$a1748fdd81b576b368b5beb4c5bc2499$18660477ec540fab145944c8bd9cf81f0e30de664eff8b3234b1585809552712",
    "scores": {
      "sub-inf": 45,
      "sub-wp": 60
    }
  },
  {
    "id": "stu-0128913805",
    "nisn": "0128913805",
    "fullName": "Aufa Furqan",
    "gradeLevel": 9,
    "classRoom": "IX - Zubair",
    "motherNameHash": "scrypt$d6104d6cf12fca2ee393d984a5f843b8$cfa2232a875c07be175de0cb0f6888bdc0c6f6b3cbfa65b8c03ced7fe80eb6bc",
    "scores": {
      "sub-inf": 50,
      "sub-wp": 62.5
    }
  },
  {
    "id": "stu-3126517148",
    "nisn": "3126517148",
    "fullName": "AZMIL RIZKY ZAIDAN",
    "gradeLevel": 9,
    "classRoom": "IX - Zubair",
    "motherNameHash": "scrypt$e7ffe112ea149d8fdb74fd68cc0091c0$3b8914a464c08b171918e8d6adb8bc7e5c6a8049439e05276027b7c6e36778af",
    "scores": {
      "sub-inf": 70,
      "sub-wp": 70
    }
  },
  {
    "id": "stu-0129918986",
    "nisn": "0129918986",
    "fullName": "Falah Anandra Raza",
    "gradeLevel": 9,
    "classRoom": "IX - Zubair",
    "motherNameHash": "scrypt$399b55cb5aba8eb04c9057addbba9405$5f8395e49fd0938965ff7f3b5d6e6e3ffafea8f4428387e72508a459147b0f5f",
    "scores": {
      "sub-inf": 75,
      "sub-wp": 67.5
    }
  },
  {
    "id": "stu-0114924904",
    "nisn": "0114924904",
    "fullName": "Jadid Aslam Durrani",
    "gradeLevel": 9,
    "classRoom": "IX - Zubair",
    "motherNameHash": "scrypt$51f85490130f1a60e1c90c3d42152d3a$5242d663e5dd12aaf6a09eb2ebe3540b3032a0308dc542882e85d8ce5896c554",
    "scores": {
      "sub-inf": 55,
      "sub-wp": 42.5
    }
  },
  {
    "id": "stu-0121257850",
    "nisn": "0121257850",
    "fullName": "M. Rafa Mubarak",
    "gradeLevel": 9,
    "classRoom": "IX - Zubair",
    "motherNameHash": "scrypt$30721fa35af78ec88acfb831a782e6cf$283859aeb875c7625e0de44357df5a1ad69e152877470b03c5b7631cf14f4e22",
    "scores": {
      "sub-inf": 70,
      "sub-wp": 65
    }
  },
  {
    "id": "stu-0129771143",
    "nisn": "0129771143",
    "fullName": "Muhammad Alfaris",
    "gradeLevel": 9,
    "classRoom": "IX - Zubair",
    "motherNameHash": "scrypt$d827cd7344a891a4c50adbd30a4ada4a$1684b465fae2cc912f698c575f72cbc5b7214c6b9932c5e7dbc31e516d04346e",
    "scores": {
      "sub-inf": 77.5,
      "sub-wp": 70
    }
  },
  {
    "id": "stu-0126759151",
    "nisn": "0126759151",
    "fullName": "Muhammad Arqan Syafiq",
    "gradeLevel": 9,
    "classRoom": "IX - Zubair",
    "motherNameHash": "scrypt$113f2aa985ab96686d212580e8fc7a60$011b30030432bf5cae9d751d01d3b460497edd031f44540317d696751ee5979c",
    "scores": {
      "sub-inf": 77.5,
      "sub-wp": 72.5
    }
  },
  {
    "id": "stu-3129232066",
    "nisn": "3129232066",
    "fullName": "Muhammad Daffaizlamy",
    "gradeLevel": 9,
    "classRoom": "IX - Zubair",
    "motherNameHash": "scrypt$15dd0f4a5586946b9342cac8ed415bb2$24c3e91aa39ad27009cf25bf28b0d8d5bb0b1295285c6bb9837bf7614507ec10",
    "scores": {
      "sub-inf": 55,
      "sub-wp": 57.5
    }
  },
  {
    "id": "stu-0129028719",
    "nisn": "0129028719",
    "fullName": "Muhammad Faris Al-Qadri",
    "gradeLevel": 9,
    "classRoom": "IX - Zubair",
    "motherNameHash": "scrypt$bbee778ae5abdb8210273ddec047748c$9eaacf1bcb4fedb0321846f884c3d1e72a05ec6f811f21601ee07b0982848c6a",
    "scores": {
      "sub-inf": 27.5,
      "sub-wp": 35
    }
  },
  {
    "id": "stu-0125471391",
    "nisn": "0125471391",
    "fullName": "MUHAMMAD NAFIS ALFATTAH",
    "gradeLevel": 9,
    "classRoom": "IX - Zubair",
    "motherNameHash": "scrypt$36d9179c24d56facc5b4405a93af120e$a958f4756eff32ba707bcc83db9dc1aefa87e1f40fabe59f3c85d330e88de5f4",
    "scores": {
      "sub-inf": 80,
      "sub-wp": 80
    }
  },
  {
    "id": "stu-0111045644",
    "nisn": "0111045644",
    "fullName": "MUHAMMAD NAFIS RYSINA",
    "gradeLevel": 9,
    "classRoom": "IX - Zubair",
    "motherNameHash": "scrypt$c9c5e1968020430a141896b3412dc542$fe281d5ed123186baaeb4842576f9830883d99df759dcbbbd94c5b1e62822656",
    "scores": {
      "sub-inf": 40,
      "sub-wp": 52.5
    }
  },
  {
    "id": "stu-0129244234",
    "nisn": "0129244234",
    "fullName": "MUHAMMAD NAIL SALAFY",
    "gradeLevel": 9,
    "classRoom": "IX - Zubair",
    "motherNameHash": "scrypt$4c35437942ba32c5135e751d82a7675d$99e50060dcae2beb06a5cda4e4b2854d7f095f3b63414bd7146fbe53e0b4e546",
    "scores": {
      "sub-inf": 50,
      "sub-wp": 45
    }
  },
  {
    "id": "stu-0127063264",
    "nisn": "0127063264",
    "fullName": "MUHAMMAD NAUFAL",
    "gradeLevel": 9,
    "classRoom": "IX - Zubair",
    "motherNameHash": "scrypt$9b3d5e62e4b3ac528cadfe08ccf829c2$af00404619ecddef07bbcddac9a3dd67e72b0279f9fc46a801bf126fe3828f55",
    "scores": {
      "sub-inf": 35
    }
  },
  {
    "id": "stu-0123210144",
    "nisn": "0123210144",
    "fullName": "Muhammad Rafa Wibowo",
    "gradeLevel": 9,
    "classRoom": "IX - Zubair",
    "motherNameHash": "scrypt$d12f052b22ec0f4317fe902b7e37bd15$c58602a7052c8d7a3872f1cf58fe8f2986d28ac7706e714730e1aceb50556075",
    "scores": {
      "sub-inf": 87.5,
      "sub-wp": 70
    }
  },
  {
    "id": "stu-3118381072",
    "nisn": "3118381072",
    "fullName": "MUHAMMAD RIZKA RAMADHAN",
    "gradeLevel": 9,
    "classRoom": "IX - Zubair",
    "motherNameHash": "scrypt$d6d0817c8d1cdc5a729c6c4de03d1789$8e64ffb06dfe96dd5357b7084574e65a8302a8d9d5f37c2d2c8db94f5388f887",
    "scores": {
      "sub-inf": 85,
      "sub-wp": 72.5
    }
  },
  {
    "id": "stu-0129599776",
    "nisn": "0129599776",
    "fullName": "MUHAMMAD THAIFUR RAZA",
    "gradeLevel": 9,
    "classRoom": "IX - Zubair",
    "motherNameHash": "scrypt$ecab029d71d9e82eb7aae22a376ec980$1856b16d15af32f3ff14753aad7312584e4b366c432b6f43caa82b82a980d0da",
    "scores": {
      "sub-inf": 57.5,
      "sub-wp": 57.5
    }
  },
  {
    "id": "stu-0126166366",
    "nisn": "0126166366",
    "fullName": "Muhammad Willy",
    "gradeLevel": 9,
    "classRoom": "IX - Zubair",
    "motherNameHash": "scrypt$8dada5b06eac10226c2d02fcf25d3913$576a256948a9102120a8fedd804773350a699ca5e3975bd83e115052a3167c7c",
    "scores": {
      "sub-inf": 47.5,
      "sub-wp": 30
    }
  },
  {
    "id": "stu-0125427668",
    "nisn": "0125427668",
    "fullName": "Muhammad Zaidan AR Razaaq",
    "gradeLevel": 9,
    "classRoom": "IX - Zubair",
    "motherNameHash": "scrypt$84c3a728788491a38af568594190e7c7$bf2fcca0551d26552b73136738ff3dfc71d18ab6f064a4ca8ecd03626301cb3b",
    "scores": {
      "sub-inf": 67.5,
      "sub-wp": 70
    }
  },
  {
    "id": "stu-0124457689",
    "nisn": "0124457689",
    "fullName": "Syuja Al-Awhad Nasution",
    "gradeLevel": 9,
    "classRoom": "IX - Zubair",
    "motherNameHash": "scrypt$226ef07ff62cb7295c0de11a1583dda6$e15695ed9e8b4f5079993368368d80acb957b3a704516b7f598c223b775db1df",
    "scores": {
      "sub-inf": 70,
      "sub-wp": 65
    }
  },
  {
    "id": "stu-0121910242",
    "nisn": "0121910242",
    "fullName": "TEUKU ARIF FATHAN",
    "gradeLevel": 9,
    "classRoom": "IX - Zubair",
    "motherNameHash": "scrypt$a905f692c4857a2e2d56525a1d351176$75a4e8cc52c618bc475de3c5462342e1c9126bd804509b6b18c98d27d238f26a",
    "scores": {
      "sub-inf": 60,
      "sub-wp": 70
    }
  },
  {
    "id": "stu-0127999214",
    "nisn": "0127999214",
    "fullName": "Teuku Rafi Aulia",
    "gradeLevel": 9,
    "classRoom": "IX - Zubair",
    "motherNameHash": "scrypt$e51091509d7dd14ab090a2eeec6fef28$4214ea361c5246ff63e7e05e089ce15b5c541bf7ad7e18aaf710abbccf75935d",
    "scores": {
      "sub-inf": 60,
      "sub-wp": 67.5
    }
  },
  {
    "id": "stu-0126582749",
    "nisn": "0126582749",
    "fullName": "Zayan Al-Quwaisi",
    "gradeLevel": 9,
    "classRoom": "IX - Zubair",
    "motherNameHash": "scrypt$03de507512aca68cb85e58d66877b781$34338e3dd1859a64db7fab3f25548d2fbb2d49cdf2ea6e547198cf7f16cd95c6",
    "scores": {
      "sub-inf": 45,
      "sub-wp": 67.5
    }
  }
];
