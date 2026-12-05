import * as React from "react";

const assetPathPrefix = `${import.meta.env.BASE_URL}assets`;
const imgRectangle4 = `${assetPathPrefix}/87b6b.png`;
const imgRectangle9 = `${assetPathPrefix}/818de.png`;
const imgRectangle12 = `${assetPathPrefix}/366b4.png`;
const imgRectangle17 = `${assetPathPrefix}/420ec.png`;
const imgRectangle22 = `${assetPathPrefix}/45057.png`;
const imgRectangle26 = `${assetPathPrefix}/75529.png`;
const imgRectangle28 = `${assetPathPrefix}/dea14.png`;
const imgRectangle30 = `${assetPathPrefix}/ca271.png`;
const imgRectangle32 = `${assetPathPrefix}/fa320.png`;
const imgRectangle34 = `${assetPathPrefix}/b94d2.png`;
const imgRectangle36 = `${assetPathPrefix}/a4a17.png`;
const imgRectangle38 = `${assetPathPrefix}/6f425.png`;
const imgRectangle40 = `${assetPathPrefix}/0063c.png`;
const imgRectangle42 = `${assetPathPrefix}/353ff.png`;
const imgRectangle44 = `${assetPathPrefix}/fc6c8.png`;
const imgRectangle51 = `${assetPathPrefix}/18c54.png`;
const imgRectangle57 = `${assetPathPrefix}/4a24a.png`;
const imgRectangle63 = `${assetPathPrefix}/514d5.png`;
const imgRectangle64 = `${assetPathPrefix}/14c79.png`;
const imgRectangle65 = `${assetPathPrefix}/ff532.png`;
const imgRectangle66 = `${assetPathPrefix}/5c3ff.png`;
const imgRectangle71 = `${assetPathPrefix}/0305c.png`;
const imgRectangle76 = `${assetPathPrefix}/259a6.png`;
const imgRectangle79 = `${assetPathPrefix}/ad549.png`;
const imgRectangle82 = `${assetPathPrefix}/d45db.png`;
const imgRectangle88 = `${assetPathPrefix}/6ffee.png`;
const imgRectangle92 = `${assetPathPrefix}/7c011.png`;
const imgRectangle97 = `${assetPathPrefix}/218de.png`;
const imgRectangle103 = `${assetPathPrefix}/c1cb4.png`;
const imgRectangle109 = `${assetPathPrefix}/a166a.png`;
const imgEllipse2 = `${assetPathPrefix}/f6b3f.svg`;
const imgEllipse3 = `${assetPathPrefix}/2bb91.svg`;
const imgVector17 = `${assetPathPrefix}/fd2fb.svg`;
const imgVector2 = `${assetPathPrefix}/62c6b.svg`;
const imgRectangle = `${assetPathPrefix}/f1cb8.svg`;
const imgRectangle1 = `${assetPathPrefix}/a7151.svg`;
const imgRectangle2 = `${assetPathPrefix}/eac8a.svg`;
const imgRectangle3 = `${assetPathPrefix}/c609a.svg`;
const imgRectangle5 = `${assetPathPrefix}/76710.svg`;
const imgRectangle6 = `${assetPathPrefix}/a8d94.svg`;
const imgRectangle7 = `${assetPathPrefix}/d9825.svg`;
const imgRectangle8 = `${assetPathPrefix}/55e3a.svg`;
const imgRectangle10 = `${assetPathPrefix}/f20b0.svg`;
const imgRectangle11 = `${assetPathPrefix}/84dec.svg`;
const imgRectangle13 = `${assetPathPrefix}/1b35e.svg`;
const imgRectangle14 = `${assetPathPrefix}/655d8.svg`;
const imgRectangle15 = `${assetPathPrefix}/4ce47.svg`;
const imgRectangle16 = `${assetPathPrefix}/e25dd.svg`;
const imgRectangle18 = `${assetPathPrefix}/020d4.svg`;
const imgRectangle19 = `${assetPathPrefix}/9be84.svg`;
const imgRectangle20 = `${assetPathPrefix}/84c89.svg`;
const imgRectangle21 = `${assetPathPrefix}/1acee.svg`;
const imgRectangle23 = `${assetPathPrefix}/b14bf.svg`;
const imgRectangle24 = `${assetPathPrefix}/dde54.svg`;
const imgRectangle25 = `${assetPathPrefix}/f91f9.svg`;
const imgRectangle27 = `${assetPathPrefix}/204e4.svg`;
const imgRectangle29 = `${assetPathPrefix}/41e3f.svg`;
const imgRectangle31 = `${assetPathPrefix}/0fa83.svg`;
const imgRectangle33 = `${assetPathPrefix}/1c264.svg`;
const imgRectangle35 = `${assetPathPrefix}/1c416.svg`;
const imgRectangle37 = `${assetPathPrefix}/0a87a.svg`;
const imgRectangle39 = `${assetPathPrefix}/2f167.svg`;
const imgRectangle41 = `${assetPathPrefix}/277d7.svg`;
const imgRectangle43 = `${assetPathPrefix}/021f9.svg`;
const imgGroup = `${assetPathPrefix}/e4263.svg`;
const imgGroup1 = `${assetPathPrefix}/cfb9d.svg`;
const imgGroup2 = `${assetPathPrefix}/3db16.svg`;
const imgGroup3 = `${assetPathPrefix}/c2858.svg`;
const imgGroup4 = `${assetPathPrefix}/12e43.svg`;
const imgGroup5 = `${assetPathPrefix}/7d937.svg`;
const imgRectangle45 = `${assetPathPrefix}/16594.svg`;
const imgRectangle46 = `${assetPathPrefix}/7bfee.svg`;
const imgRectangle47 = `${assetPathPrefix}/2875d.svg`;
const imgRectangle48 = `${assetPathPrefix}/64647.svg`;
const imgRectangle49 = `${assetPathPrefix}/d7a15.svg`;
const imgRectangle50 = `${assetPathPrefix}/4986d.svg`;
const imgGroup6 = `${assetPathPrefix}/01a61.svg`;
const imgGroup7 = `${assetPathPrefix}/c9dd0.svg`;
const imgGroup8 = `${assetPathPrefix}/12416.svg`;
const imgGroup9 = `${assetPathPrefix}/2507b.svg`;
const imgGroup10 = `${assetPathPrefix}/37f56.svg`;
const imgGroup11 = `${assetPathPrefix}/7bb89.svg`;
const imgGroup12 = `${assetPathPrefix}/1add9.svg`;
const imgGroup13 = `${assetPathPrefix}/67feb.svg`;
const imgGroup14 = `${assetPathPrefix}/01728.svg`;
const imgGroup15 = `${assetPathPrefix}/61190.svg`;
const imgGroup16 = `${assetPathPrefix}/5687a.svg`;
const imgGroup17 = `${assetPathPrefix}/5faa0.svg`;
const imgGroup18 = `${assetPathPrefix}/a496f.svg`;
const imgGroup19 = `${assetPathPrefix}/8fc10.svg`;
const imgGroup20 = `${assetPathPrefix}/77ec9.svg`;
const imgGroup21 = `${assetPathPrefix}/15d13.svg`;
const imgGroup22 = `${assetPathPrefix}/312a8.svg`;
const imgGroup23 = `${assetPathPrefix}/acab3.svg`;
const imgGroup24 = `${assetPathPrefix}/9f938.svg`;
const imgGroup25 = `${assetPathPrefix}/87bd6.svg`;
const imgGroup26 = `${assetPathPrefix}/14e66.svg`;
const imgGroup27 = `${assetPathPrefix}/342bd.svg`;
const imgGroup28 = `${assetPathPrefix}/afdba.svg`;
const imgGroup29 = `${assetPathPrefix}/666cb.svg`;
const imgGroup30 = `${assetPathPrefix}/7fab0.svg`;
const imgGroup31 = `${assetPathPrefix}/55d29.svg`;
const imgGroup32 = `${assetPathPrefix}/e7c04.svg`;
const imgGroup33 = `${assetPathPrefix}/8e155.svg`;
const imgGroup34 = `${assetPathPrefix}/157e8.svg`;
const imgGroup35 = `${assetPathPrefix}/bb8d2.svg`;
const imgGroup36 = `${assetPathPrefix}/bda6a.svg`;
const imgGroup37 = `${assetPathPrefix}/f4e0c.svg`;
const imgGroup38 = `${assetPathPrefix}/ae193.svg`;
const imgGroup39 = `${assetPathPrefix}/bcaf2.svg`;
const imgGroup40 = `${assetPathPrefix}/8e598.svg`;
const imgGroup41 = `${assetPathPrefix}/f44a3.svg`;
const imgGroup42 = `${assetPathPrefix}/09e35.svg`;
const imgGroup43 = `${assetPathPrefix}/74087.svg`;
const imgGroup44 = `${assetPathPrefix}/edc14.svg`;
const imgGroup45 = `${assetPathPrefix}/086b4.svg`;
const imgGroup46 = `${assetPathPrefix}/98ed2.svg`;
const imgGroup47 = `${assetPathPrefix}/b8d70.svg`;
const imgGroup48 = `${assetPathPrefix}/26f3a.svg`;
const imgGroup49 = `${assetPathPrefix}/11e2e.svg`;
const imgGroup50 = `${assetPathPrefix}/2637b.svg`;
const imgRectangle52 = `${assetPathPrefix}/b23bd.svg`;
const imgRectangle53 = `${assetPathPrefix}/8e584.svg`;
const imgRectangle54 = `${assetPathPrefix}/ef666.svg`;
const imgRectangle55 = `${assetPathPrefix}/f2ab6.svg`;
const imgRectangle56 = `${assetPathPrefix}/508c1.svg`;
const imgGroup51 = `${assetPathPrefix}/8a3b6.svg`;
const imgGroup52 = `${assetPathPrefix}/9ad04.svg`;
const imgGroup53 = `${assetPathPrefix}/cc1b9.svg`;
const imgGroup54 = `${assetPathPrefix}/19586.svg`;
const imgGroup55 = `${assetPathPrefix}/d5174.svg`;
const imgGroup56 = `${assetPathPrefix}/ee10d.svg`;
const imgGroup57 = `${assetPathPrefix}/1187b.svg`;
const imgGroup58 = `${assetPathPrefix}/a4fde.svg`;
const imgGroup59 = `${assetPathPrefix}/acb16.svg`;
const imgGroup60 = `${assetPathPrefix}/e56fe.svg`;
const imgGroup61 = `${assetPathPrefix}/a474c.svg`;
const imgGroup62 = `${assetPathPrefix}/0aea9.svg`;
const imgGroup63 = `${assetPathPrefix}/47ef7.svg`;
const imgGroup64 = `${assetPathPrefix}/3c3fb.svg`;
const imgGroup65 = `${assetPathPrefix}/ce9d6.svg`;
const imgGroup66 = `${assetPathPrefix}/c2838.svg`;
const imgGroup67 = `${assetPathPrefix}/2841f.svg`;
const imgGroup68 = `${assetPathPrefix}/88903.svg`;
const imgGroup69 = `${assetPathPrefix}/113ec.svg`;
const imgGroup70 = `${assetPathPrefix}/efd1e.svg`;
const imgGroup71 = `${assetPathPrefix}/5be98.svg`;
const imgGroup72 = `${assetPathPrefix}/35771.svg`;
const imgGroup73 = `${assetPathPrefix}/9c8cf.svg`;
const imgGroup74 = `${assetPathPrefix}/0dcdc.svg`;
const imgGroup75 = `${assetPathPrefix}/eedb7.svg`;
const imgGroup76 = `${assetPathPrefix}/31869.svg`;
const imgGroup77 = `${assetPathPrefix}/b0d96.svg`;
const imgGroup78 = `${assetPathPrefix}/37124.svg`;
const imgGroup79 = `${assetPathPrefix}/f7ee7.svg`;
const imgGroup80 = `${assetPathPrefix}/f4da5.svg`;
const imgGroup81 = `${assetPathPrefix}/c9523.svg`;
const imgGroup82 = `${assetPathPrefix}/b3f24.svg`;
const imgGroup83 = `${assetPathPrefix}/642c7.svg`;
const imgGroup84 = `${assetPathPrefix}/b6aa5.svg`;
const imgGroup85 = `${assetPathPrefix}/15340.svg`;
const imgGroup86 = `${assetPathPrefix}/db799.svg`;
const imgRectangle58 = `${assetPathPrefix}/60c21.svg`;
const imgRectangle59 = `${assetPathPrefix}/f774d.svg`;
const imgRectangle60 = `${assetPathPrefix}/aeec8.svg`;
const imgRectangle61 = `${assetPathPrefix}/2310a.svg`;
const imgRectangle62 = `${assetPathPrefix}/30828.svg`;
const imgGroup87 = `${assetPathPrefix}/af99c.svg`;
const imgGroup88 = `${assetPathPrefix}/f79f1.svg`;
const imgGroup89 = `${assetPathPrefix}/80057.svg`;
const imgGroup90 = `${assetPathPrefix}/3743b.svg`;
const imgGroup91 = `${assetPathPrefix}/91e35.svg`;
const imgGroup92 = `${assetPathPrefix}/325a1.svg`;
const imgGroup93 = `${assetPathPrefix}/7ac63.svg`;
const imgGroup94 = `${assetPathPrefix}/cf8e6.svg`;
const imgGroup95 = `${assetPathPrefix}/9bf64.svg`;
const imgGroup96 = `${assetPathPrefix}/42529.svg`;
const imgGroup97 = `${assetPathPrefix}/f6b46.svg`;
const imgGroup98 = `${assetPathPrefix}/f8614.svg`;
const imgGroup99 = `${assetPathPrefix}/edbce.svg`;
const imgGroup100 = `${assetPathPrefix}/bd485.svg`;
const imgGroup101 = `${assetPathPrefix}/554ac.svg`;
const imgGroup102 = `${assetPathPrefix}/e3391.svg`;
const imgGroup103 = `${assetPathPrefix}/fc385.svg`;
const imgGroup104 = `${assetPathPrefix}/8ff87.svg`;
const imgGroup105 = `${assetPathPrefix}/42760.svg`;
const imgGroup106 = `${assetPathPrefix}/ebb62.svg`;
const imgGroup107 = `${assetPathPrefix}/30a2f.svg`;
const imgGroup108 = `${assetPathPrefix}/e1ffc.svg`;
const imgGroup109 = `${assetPathPrefix}/cef83.svg`;
const imgRectangle67 = `${assetPathPrefix}/38dc0.svg`;
const imgRectangle68 = `${assetPathPrefix}/8641a.svg`;
const imgRectangle69 = `${assetPathPrefix}/9c151.svg`;
const imgRectangle70 = `${assetPathPrefix}/a260f.svg`;
const imgRectangle72 = `${assetPathPrefix}/9a887.svg`;
const imgRectangle73 = `${assetPathPrefix}/012f7.svg`;
const imgRectangle74 = `${assetPathPrefix}/a7e9b.svg`;
const imgRectangle75 = `${assetPathPrefix}/b8605.svg`;
const imgRectangle77 = `${assetPathPrefix}/5daf5.svg`;
const imgRectangle78 = `${assetPathPrefix}/6c60f.svg`;
const imgRectangle80 = `${assetPathPrefix}/dedcc.svg`;
const imgRectangle81 = `${assetPathPrefix}/1573d.svg`;
const imgGroup110 = `${assetPathPrefix}/fcb4c.svg`;
const imgGroup111 = `${assetPathPrefix}/e9f2f.svg`;
const imgGroup112 = `${assetPathPrefix}/1bedf.svg`;
const imgGroup113 = `${assetPathPrefix}/7d77d.svg`;
const imgGroup114 = `${assetPathPrefix}/62761.svg`;
const imgGroup115 = `${assetPathPrefix}/236d7.svg`;
const imgRectangle83 = `${assetPathPrefix}/738c3.svg`;
const imgRectangle84 = `${assetPathPrefix}/f5604.svg`;
const imgRectangle85 = `${assetPathPrefix}/84ed0.svg`;
const imgRectangle86 = `${assetPathPrefix}/fa30c.svg`;
const imgRectangle87 = `${assetPathPrefix}/c04ee.svg`;
const imgGroup116 = `${assetPathPrefix}/6a81a.svg`;
const imgGroup117 = `${assetPathPrefix}/fab46.svg`;
const imgGroup118 = `${assetPathPrefix}/2e168.svg`;
const imgGroup119 = `${assetPathPrefix}/2a108.svg`;
const imgGroup120 = `${assetPathPrefix}/7ad00.svg`;
const imgGroup121 = `${assetPathPrefix}/d8795.svg`;
const imgGroup122 = `${assetPathPrefix}/78fd9.svg`;
const imgGroup123 = `${assetPathPrefix}/1f437.svg`;
const imgGroup124 = `${assetPathPrefix}/7a5e8.svg`;
const imgGroup125 = `${assetPathPrefix}/ed6c7.svg`;
const imgGroup126 = `${assetPathPrefix}/3414d.svg`;
const imgGroup127 = `${assetPathPrefix}/1e2da.svg`;
const imgGroup128 = `${assetPathPrefix}/80740.svg`;
const imgGroup129 = `${assetPathPrefix}/33598.svg`;
const imgGroup130 = `${assetPathPrefix}/6cd97.svg`;
const imgGroup131 = `${assetPathPrefix}/c3a82.svg`;
const imgGroup132 = `${assetPathPrefix}/45ff2.svg`;
const imgGroup133 = `${assetPathPrefix}/a6fd8.svg`;
const imgGroup134 = `${assetPathPrefix}/16792.svg`;
const imgGroup135 = `${assetPathPrefix}/2c63b.svg`;
const imgGroup136 = `${assetPathPrefix}/632e7.svg`;
const imgGroup137 = `${assetPathPrefix}/3d58e.svg`;
const imgGroup138 = `${assetPathPrefix}/5351d.svg`;
const imgGroup139 = `${assetPathPrefix}/156d2.svg`;
const imgGroup140 = `${assetPathPrefix}/74fb4.svg`;
const imgGroup141 = `${assetPathPrefix}/9d087.svg`;
const imgGroup142 = `${assetPathPrefix}/4549c.svg`;
const imgGroup143 = `${assetPathPrefix}/c9667.svg`;
const imgGroup144 = `${assetPathPrefix}/8f71c.svg`;
const imgGroup145 = `${assetPathPrefix}/efb43.svg`;
const imgGroup146 = `${assetPathPrefix}/7e8a0.svg`;
const imgGroup147 = `${assetPathPrefix}/5262e.svg`;
const imgGroup148 = `${assetPathPrefix}/4613b.svg`;
const imgGroup149 = `${assetPathPrefix}/0afd0.svg`;
const imgGroup150 = `${assetPathPrefix}/a3ca9.svg`;
const imgGroup151 = `${assetPathPrefix}/9fa51.svg`;
const imgGroup152 = `${assetPathPrefix}/a0ef3.svg`;
const imgGroup153 = `${assetPathPrefix}/66d68.svg`;
const imgGroup154 = `${assetPathPrefix}/8f1f3.svg`;
const imgGroup155 = `${assetPathPrefix}/0b422.svg`;
const imgGroup156 = `${assetPathPrefix}/d2bd5.svg`;
const imgGroup157 = `${assetPathPrefix}/b6759.svg`;
const imgGroup158 = `${assetPathPrefix}/cd4f9.svg`;
const imgGroup159 = `${assetPathPrefix}/6600c.svg`;
const imgRectangle89 = `${assetPathPrefix}/56e03.svg`;
const imgRectangle90 = `${assetPathPrefix}/4945b.svg`;
const imgRectangle91 = `${assetPathPrefix}/2c342.svg`;
const imgGroup160 = `${assetPathPrefix}/39cac.svg`;
const imgGroup161 = `${assetPathPrefix}/71a57.svg`;
const imgGroup162 = `${assetPathPrefix}/addf7.svg`;
const imgGroup163 = `${assetPathPrefix}/a4866.svg`;
const imgGroup164 = `${assetPathPrefix}/770f4.svg`;
const imgGroup165 = `${assetPathPrefix}/c48c0.svg`;
const imgGroup166 = `${assetPathPrefix}/c7b2e.svg`;
const imgGroup167 = `${assetPathPrefix}/5cf47.svg`;
const imgGroup168 = `${assetPathPrefix}/fad57.svg`;
const imgGroup169 = `${assetPathPrefix}/02437.svg`;
const imgGroup170 = `${assetPathPrefix}/16035.svg`;
const imgGroup171 = `${assetPathPrefix}/257c4.svg`;
const imgGroup172 = `${assetPathPrefix}/072ef.svg`;
const imgGroup173 = `${assetPathPrefix}/60ab9.svg`;
const imgGroup174 = `${assetPathPrefix}/0fe21.svg`;
const imgGroup175 = `${assetPathPrefix}/6385b.svg`;
const imgGroup176 = `${assetPathPrefix}/e5270.svg`;
const imgGroup177 = `${assetPathPrefix}/1f579.svg`;
const imgGroup178 = `${assetPathPrefix}/2ea64.svg`;
const imgGroup179 = `${assetPathPrefix}/50c78.svg`;
const imgGroup180 = `${assetPathPrefix}/a081d.svg`;
const imgGroup181 = `${assetPathPrefix}/38a29.svg`;
const imgGroup182 = `${assetPathPrefix}/997e6.svg`;
const imgGroup183 = `${assetPathPrefix}/aa5b2.svg`;
const imgGroup184 = `${assetPathPrefix}/acd80.svg`;
const imgGroup185 = `${assetPathPrefix}/fdf35.svg`;
const imgGroup186 = `${assetPathPrefix}/579a3.svg`;
const imgGroup187 = `${assetPathPrefix}/17b19.svg`;
const imgGroup188 = `${assetPathPrefix}/3e9a8.svg`;
const imgGroup189 = `${assetPathPrefix}/07576.svg`;
const imgGroup190 = `${assetPathPrefix}/574d2.svg`;
const imgGroup191 = `${assetPathPrefix}/865ec.svg`;
const imgGroup192 = `${assetPathPrefix}/7d870.svg`;
const imgGroup193 = `${assetPathPrefix}/3816d.svg`;
const imgGroup194 = `${assetPathPrefix}/827ef.svg`;
const imgGroup195 = `${assetPathPrefix}/7339f.svg`;
const imgRectangle93 = `${assetPathPrefix}/7e53e.svg`;
const imgRectangle94 = `${assetPathPrefix}/3f114.svg`;
const imgRectangle95 = `${assetPathPrefix}/ece43.svg`;
const imgRectangle96 = `${assetPathPrefix}/ed92a.svg`;
const imgGroup196 = `${assetPathPrefix}/30537.svg`;
const imgGroup197 = `${assetPathPrefix}/1a103.svg`;
const imgGroup198 = `${assetPathPrefix}/b3c64.svg`;
const imgGroup199 = `${assetPathPrefix}/c00e3.svg`;
const imgGroup200 = `${assetPathPrefix}/c727a.svg`;
const imgGroup201 = `${assetPathPrefix}/672db.svg`;
const imgGroup202 = `${assetPathPrefix}/7fcf7.svg`;
const imgGroup203 = `${assetPathPrefix}/2fde8.svg`;
const imgGroup204 = `${assetPathPrefix}/fdde7.svg`;
const imgGroup205 = `${assetPathPrefix}/347f3.svg`;
const imgGroup206 = `${assetPathPrefix}/e428e.svg`;
const imgGroup207 = `${assetPathPrefix}/4d1d3.svg`;
const imgGroup208 = `${assetPathPrefix}/b1c0e.svg`;
const imgGroup209 = `${assetPathPrefix}/8b47a.svg`;
const imgGroup210 = `${assetPathPrefix}/a1498.svg`;
const imgGroup211 = `${assetPathPrefix}/52db0.svg`;
const imgGroup212 = `${assetPathPrefix}/a482f.svg`;
const imgGroup213 = `${assetPathPrefix}/dffbb.svg`;
const imgGroup214 = `${assetPathPrefix}/36b16.svg`;
const imgGroup215 = `${assetPathPrefix}/3618e.svg`;
const imgGroup216 = `${assetPathPrefix}/37ff2.svg`;
const imgGroup217 = `${assetPathPrefix}/70901.svg`;
const imgGroup218 = `${assetPathPrefix}/89141.svg`;
const imgGroup219 = `${assetPathPrefix}/d4e55.svg`;
const imgGroup220 = `${assetPathPrefix}/ad1ff.svg`;
const imgGroup221 = `${assetPathPrefix}/e045c.svg`;
const imgGroup222 = `${assetPathPrefix}/273f7.svg`;
const imgGroup223 = `${assetPathPrefix}/d8bde.svg`;
const imgGroup224 = `${assetPathPrefix}/130e4.svg`;
const imgGroup225 = `${assetPathPrefix}/d5a08.svg`;
const imgGroup226 = `${assetPathPrefix}/4556a.svg`;
const imgRectangle98 = `${assetPathPrefix}/60e2a.svg`;
const imgRectangle99 = `${assetPathPrefix}/7d24f.svg`;
const imgRectangle100 = `${assetPathPrefix}/d5348.svg`;
const imgRectangle101 = `${assetPathPrefix}/07c92.svg`;
const imgRectangle102 = `${assetPathPrefix}/979ff.svg`;
const imgGroup227 = `${assetPathPrefix}/accc8.svg`;
const imgGroup228 = `${assetPathPrefix}/245b9.svg`;
const imgGroup229 = `${assetPathPrefix}/bd859.svg`;
const imgGroup230 = `${assetPathPrefix}/c8832.svg`;
const imgGroup231 = `${assetPathPrefix}/dee2a.svg`;
const imgGroup232 = `${assetPathPrefix}/c8286.svg`;
const imgGroup233 = `${assetPathPrefix}/c9fa8.svg`;
const imgGroup234 = `${assetPathPrefix}/66ee2.svg`;
const imgGroup235 = `${assetPathPrefix}/fc3ce.svg`;
const imgGroup236 = `${assetPathPrefix}/ab642.svg`;
const imgGroup237 = `${assetPathPrefix}/066b9.svg`;
const imgGroup238 = `${assetPathPrefix}/39e8e.svg`;
const imgGroup239 = `${assetPathPrefix}/76511.svg`;
const imgGroup240 = `${assetPathPrefix}/d3892.svg`;
const imgGroup241 = `${assetPathPrefix}/65a64.svg`;
const imgGroup242 = `${assetPathPrefix}/a4468.svg`;
const imgGroup243 = `${assetPathPrefix}/44acf.svg`;
const imgGroup244 = `${assetPathPrefix}/a8f07.svg`;
const imgGroup245 = `${assetPathPrefix}/056a2.svg`;
const imgGroup246 = `${assetPathPrefix}/529be.svg`;
const imgGroup247 = `${assetPathPrefix}/85d41.svg`;
const imgGroup248 = `${assetPathPrefix}/8487b.svg`;
const imgGroup249 = `${assetPathPrefix}/33045.svg`;
const imgGroup250 = `${assetPathPrefix}/48099.svg`;
const imgGroup251 = `${assetPathPrefix}/04eb4.svg`;
const imgGroup252 = `${assetPathPrefix}/9fd00.svg`;
const imgGroup253 = `${assetPathPrefix}/967b4.svg`;
const imgGroup254 = `${assetPathPrefix}/88c2f.svg`;
const imgGroup255 = `${assetPathPrefix}/b48ab.svg`;
const imgGroup256 = `${assetPathPrefix}/4ec19.svg`;
const imgGroup257 = `${assetPathPrefix}/67cdb.svg`;
const imgGroup258 = `${assetPathPrefix}/443d1.svg`;
const imgGroup259 = `${assetPathPrefix}/9942f.svg`;
const imgGroup260 = `${assetPathPrefix}/e989c.svg`;
const imgGroup261 = `${assetPathPrefix}/5ff8d.svg`;
const imgGroup262 = `${assetPathPrefix}/e644c.svg`;
const imgGroup263 = `${assetPathPrefix}/10433.svg`;
const imgGroup264 = `${assetPathPrefix}/2642e.svg`;
const imgGroup265 = `${assetPathPrefix}/d5082.svg`;
const imgGroup266 = `${assetPathPrefix}/069a4.svg`;
const imgGroup267 = `${assetPathPrefix}/d10ae.svg`;
const imgGroup268 = `${assetPathPrefix}/ae8f1.svg`;
const imgGroup269 = `${assetPathPrefix}/23053.svg`;
const imgRectangle104 = `${assetPathPrefix}/f1c17.svg`;
const imgRectangle105 = `${assetPathPrefix}/7904b.svg`;
const imgRectangle106 = `${assetPathPrefix}/babfe.svg`;
const imgRectangle107 = `${assetPathPrefix}/cbf80.svg`;
const imgRectangle108 = `${assetPathPrefix}/4cfcb.svg`;
const imgGroup270 = `${assetPathPrefix}/ff5d5.svg`;
const imgGroup271 = `${assetPathPrefix}/325ab.svg`;
const imgGroup272 = `${assetPathPrefix}/c97eb.svg`;
const imgGroup273 = `${assetPathPrefix}/9769e.svg`;
const imgGroup274 = `${assetPathPrefix}/743e9.svg`;
const imgGroup275 = `${assetPathPrefix}/6d62f.svg`;
const imgGroup276 = `${assetPathPrefix}/8ca51.svg`;
const imgGroup277 = `${assetPathPrefix}/48328.svg`;
const imgGroup278 = `${assetPathPrefix}/0ff04.svg`;
const imgGroup279 = `${assetPathPrefix}/9faa5.svg`;
const imgGroup280 = `${assetPathPrefix}/dbde4.svg`;
const imgGroup281 = `${assetPathPrefix}/f5463.svg`;
const imgGroup282 = `${assetPathPrefix}/1fab1.svg`;
const imgGroup283 = `${assetPathPrefix}/afc45.svg`;
const imgGroup284 = `${assetPathPrefix}/5f2b2.svg`;
const imgGroup285 = `${assetPathPrefix}/31f09.svg`;
const imgGroup286 = `${assetPathPrefix}/e94f6.svg`;
const imgGroup287 = `${assetPathPrefix}/b9949.svg`;
const imgGroup288 = `${assetPathPrefix}/83e9c.svg`;
const imgGroup289 = `${assetPathPrefix}/67b23.svg`;
const imgGroup290 = `${assetPathPrefix}/c3d99.svg`;
const imgGroup291 = `${assetPathPrefix}/bada4.svg`;
const imgGroup292 = `${assetPathPrefix}/2e02a.svg`;
const imgGroup293 = `${assetPathPrefix}/e6ffc.svg`;
const imgGroup294 = `${assetPathPrefix}/6c811.svg`;
const imgGroup295 = `${assetPathPrefix}/7e8ca.svg`;
const imgGroup296 = `${assetPathPrefix}/efcb0.svg`;
const imgGroup297 = `${assetPathPrefix}/b6267.svg`;
const imgGroup298 = `${assetPathPrefix}/2913b.svg`;
const imgGroup299 = `${assetPathPrefix}/ae151.svg`;
const imgGroup300 = `${assetPathPrefix}/4f41d.svg`;
const imgGroup301 = `${assetPathPrefix}/44741.svg`;
const imgGroup302 = `${assetPathPrefix}/1559f.svg`;
const imgGroup303 = `${assetPathPrefix}/aaec2.svg`;
const imgImage13 = `${assetPathPrefix}/4fb56.png`;
const imgRectangle116 = `${assetPathPrefix}/bab5c.png`;
const imgRectangle117 = `${assetPathPrefix}/e0bd8.png`;
const imgRectangle118 = `${assetPathPrefix}/4578d.png`;
const imgRectangle120 = `${assetPathPrefix}/3bfc7.png`;
const imgRectangle122 = `${assetPathPrefix}/be183.png`;
const imgRectangle123 = `${assetPathPrefix}/5a951.png`;
const imgRectangle125 = `${assetPathPrefix}/34872.png`;
const imgRectangle126 = `${assetPathPrefix}/21f3e.png`;
const imgRectangle127 = `${assetPathPrefix}/6193f.png`;
const imgRectangle129 = `${assetPathPrefix}/71893.png`;
const imgRectangle131 = `${assetPathPrefix}/58be5.png`;
const imgRectangle133 = `${assetPathPrefix}/4681e.png`;
const imgRectangle135 = `${assetPathPrefix}/c530d.png`;
const imgRectangle136 = `${assetPathPrefix}/2ad13.png`;
const imgRectangle138 = `${assetPathPrefix}/1c4b5.png`;
const imgRectangle140 = `${assetPathPrefix}/f8e15.png`;
const imgRectangle142 = `${assetPathPrefix}/ac5f4.png`;
const imgRectangle144 = `${assetPathPrefix}/afb67.png`;
const imgRectangle146 = `${assetPathPrefix}/4a569.png`;
const imgRectangle148 = `${assetPathPrefix}/54b8a.png`;
const imgRectangle149 = `${assetPathPrefix}/e8fbb.png`;
const imgRectangle151 = `${assetPathPrefix}/f68b6.png`;
const imgRectangle153 = `${assetPathPrefix}/4dd1e.png`;
const imgRectangle155 = `${assetPathPrefix}/39852.png`;
const imgRectangle157 = `${assetPathPrefix}/9832a.png`;
const img185 = `${assetPathPrefix}/321d5.png`;
const img36 = `${assetPathPrefix}/944ca.png`;
const img210 = `${assetPathPrefix}/19612.png`;
const img41 = `${assetPathPrefix}/152d1.png`;
const img563 = `${assetPathPrefix}/0fb97.png`;
const img699 = `${assetPathPrefix}/8776d.png`;
const imgRectangle159 = `${assetPathPrefix}/83a70.png`;
const imgRectangle161 = `${assetPathPrefix}/cb912.png`;
const imgRectangle163 = `${assetPathPrefix}/3aae2.png`;
const imgRectangle165 = `${assetPathPrefix}/d690b.png`;
const imgRectangle167 = `${assetPathPrefix}/52da1.png`;
const imgRectangle169 = `${assetPathPrefix}/7df33.png`;
const imgRectangle171 = `${assetPathPrefix}/b2373.png`;
const imgRectangle172 = `${assetPathPrefix}/dbaaf.png`;
const imgRectangle174 = `${assetPathPrefix}/137b9.png`;
const imgRectangle176 = `${assetPathPrefix}/60c8d.png`;
const imgRectangle178 = `${assetPathPrefix}/0e25b.png`;
const imgRectangle180 = `${assetPathPrefix}/f01f1.png`;
const imgRectangle182 = `${assetPathPrefix}/be709.png`;
const imgRectangle184 = `${assetPathPrefix}/855e0.png`;
const imgRectangle186 = `${assetPathPrefix}/606cf.png`;
const imgRectangle188 = `${assetPathPrefix}/0399f.png`;
const imgRectangle190 = `${assetPathPrefix}/6f41d.png`;
const imgRectangle192 = `${assetPathPrefix}/8f97c.png`;
const imgRectangle194 = `${assetPathPrefix}/46fb8.png`;
const imgRectangle196 = `${assetPathPrefix}/4c43c.png`;
const imgRectangle198 = `${assetPathPrefix}/9be6f.png`;
const imgRectangle200 = `${assetPathPrefix}/635df.png`;
const imgRectangle202 = `${assetPathPrefix}/e42d4.png`;
const imgRectangle203 = `${assetPathPrefix}/fd850.png`;
const imgRectangle204 = `${assetPathPrefix}/5e12f.png`;
const imgRectangle205 = `${assetPathPrefix}/5cfdf.png`;
const imgRectangle206 = `${assetPathPrefix}/5a504.png`;
const imgRectangle207 = `${assetPathPrefix}/5dac8.png`;
const imgRectangle208 = `${assetPathPrefix}/12e40.png`;
const imgRectangle209 = `${assetPathPrefix}/b1e0d.png`;
const imgRectangle211 = `${assetPathPrefix}/77e10.png`;
const imgRectangle213 = `${assetPathPrefix}/bcada.png`;
const imgRectangle215 = `${assetPathPrefix}/1ed9a.png`;
const imgRectangle217 = `${assetPathPrefix}/0cfe7.png`;
const imgRectangle219 = `${assetPathPrefix}/dfb25.png`;
const imgRectangle221 = `${assetPathPrefix}/236a9.png`;
const imgRectangle223 = `${assetPathPrefix}/c8e36.png`;
const imgVector1 = `${assetPathPrefix}/b4f52.svg`;
const imgImage12 = `${assetPathPrefix}/21540.svg`;
const imgEllipse1 = `${assetPathPrefix}/4b971.svg`;
const imgEllipse4 = `${assetPathPrefix}/80caf.svg`;
const imgRectangle110 = `${assetPathPrefix}/8178e.svg`;
const imgVector4 = `${assetPathPrefix}/a3b80.svg`;
const imgRectangle111 = `${assetPathPrefix}/c3f6c.svg`;
const imgFrame7 = `${assetPathPrefix}/71f6a.svg`;
const imgRectangle112 = `${assetPathPrefix}/f9de4.svg`;
const imgVector6 = `${assetPathPrefix}/56e0f.svg`;
const imgRectangle113 = `${assetPathPrefix}/4aa5b.svg`;
const imgVector7 = `${assetPathPrefix}/ea25b.svg`;
const imgRectangle114 = `${assetPathPrefix}/6b08b.svg`;
const imgEu = `${assetPathPrefix}/5e516.svg`;
const imgRectangle115 = `${assetPathPrefix}/50dce.svg`;
const imgVector5 = `${assetPathPrefix}/0fc88.svg`;
const imgVector3 = `${assetPathPrefix}/297e1.svg`;
const imgVantus = `${assetPathPrefix}/6cc67.svg`;
const imgVector = `${assetPathPrefix}/c3e90.svg`;
const imgVector8 = `${assetPathPrefix}/79811.svg`;
const imgVector9 = `${assetPathPrefix}/35760.svg`;
const imgVector10 = `${assetPathPrefix}/69db0.svg`;
const imgFrame3 = `${assetPathPrefix}/107ad.svg`;
const imgRectangle119 = `${assetPathPrefix}/e8aeb.svg`;
const imgRectangle121 = `${assetPathPrefix}/b86b4.svg`;
const imgRectangle124 = `${assetPathPrefix}/167b4.svg`;
const imgRectangle128 = `${assetPathPrefix}/caf75.svg`;
const imgRectangle130 = `${assetPathPrefix}/6a969.svg`;
const imgRectangle132 = `${assetPathPrefix}/96306.svg`;
const imgRectangle134 = `${assetPathPrefix}/07f02.svg`;
const imgRectangle137 = `${assetPathPrefix}/71f3c.svg`;
const imgRectangle139 = `${assetPathPrefix}/a2270.svg`;
const imgRectangle141 = `${assetPathPrefix}/6263a.svg`;
const imgRectangle143 = `${assetPathPrefix}/58f83.svg`;
const imgRectangle145 = `${assetPathPrefix}/07b74.svg`;
const imgRectangle147 = `${assetPathPrefix}/5019a.svg`;
const imgRectangle150 = `${assetPathPrefix}/c6589.svg`;
const imgRectangle152 = `${assetPathPrefix}/31f5f.svg`;
const imgRectangle154 = `${assetPathPrefix}/0318f.svg`;
const imgRectangle156 = `${assetPathPrefix}/41b61.svg`;
const imgRectangle158 = `${assetPathPrefix}/721be.svg`;
const imgRectangle160 = `${assetPathPrefix}/f4c8b.svg`;
const imgRectangle162 = `${assetPathPrefix}/ae3c8.svg`;
const imgRectangle164 = `${assetPathPrefix}/90ece.svg`;
const imgRectangle166 = `${assetPathPrefix}/7fdb6.svg`;
const imgRectangle168 = `${assetPathPrefix}/0e7e9.svg`;
const imgRectangle170 = `${assetPathPrefix}/5547f.svg`;
const imgRectangle173 = `${assetPathPrefix}/1e229.svg`;
const imgRectangle175 = `${assetPathPrefix}/eaf23.svg`;
const imgRectangle177 = `${assetPathPrefix}/5bd40.svg`;
const imgRectangle179 = `${assetPathPrefix}/ab3e5.svg`;
const imgRectangle181 = `${assetPathPrefix}/141b1.svg`;
const imgRectangle183 = `${assetPathPrefix}/0bdd4.svg`;
const imgRectangle185 = `${assetPathPrefix}/c9166.svg`;
const imgRectangle187 = `${assetPathPrefix}/323f2.svg`;
const imgRectangle189 = `${assetPathPrefix}/5f156.svg`;
const imgRectangle191 = `${assetPathPrefix}/dc1bf.svg`;
const imgRectangle193 = `${assetPathPrefix}/acf37.svg`;
const imgRectangle195 = `${assetPathPrefix}/a223c.svg`;
const imgRectangle197 = `${assetPathPrefix}/a9883.svg`;
const imgRectangle199 = `${assetPathPrefix}/c0d80.svg`;
const imgRectangle201 = `${assetPathPrefix}/ef652.svg`;
const imgRectangle210 = `${assetPathPrefix}/563f4.svg`;
const imgRectangle212 = `${assetPathPrefix}/075b5.svg`;
const imgRectangle214 = `${assetPathPrefix}/b8271.svg`;
const imgRectangle216 = `${assetPathPrefix}/9aa9d.svg`;
const imgRectangle218 = `${assetPathPrefix}/e5242.svg`;
const imgRectangle220 = `${assetPathPrefix}/44c23.svg`;
const imgRectangle222 = `${assetPathPrefix}/e19d7.svg`;

function Desktop11Variant3({ className }: { className?: string }) {
  return (
    <div className={className || "bg-[#f7f6d8] h-[6372px] overflow-clip relative w-[1440px]"} data-node-id="123:788" data-name="Desktop - 11/Variant3">
      <div className="absolute bg-[#f7f6d8] h-[6372px] left-0 overflow-clip top-0 w-[1440px]" data-node-id="123:789" data-name="Desktop - 12">
        <div className="absolute bg-[#f7f6d8] h-[17872px] left-0 top-0 w-[1440px]" data-node-id="123:790" />
        <div className="absolute contents left-[81px] top-[202px]" data-node-id="123:791">
          <div className="absolute bg-[#e3f2ff] h-[72px] left-[85px] top-[210px] w-[629px]" data-node-id="123:792" />
          <div className="absolute flex h-[74px] items-center justify-center left-[83px] top-[208px] w-[4px]" data-node-id="123:793">
            <div className="flex-none rotate-180">
              <div className="bg-[#b7d9fe] h-[74px] relative w-[4px]" />
            </div>
          </div>
          <div className="absolute flex items-center justify-center left-[81px] size-[8px] top-[202px]" data-node-id="123:794">
            <div className="flex-none rotate-180">
              <div className="relative size-[8px]">
                <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
              </div>
            </div>
          </div>
          <div className="absolute bg-[#b7d9fe] h-[74px] left-[713px] top-[210px] w-[4px]" data-node-id="123:795" />
          <div className="absolute left-[711px] size-[8px] top-[282px]" data-node-id="123:796">
            <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
          </div>
          <p className="[word-break:break-word] absolute font-['Poppins:ExtraBold'] h-[78px] leading-[normal] left-[97px] not-italic text-[#223956] text-[60px] top-[202px] tracking-[1.8px] w-[607px]" data-node-id="123:797">{`UI/UX & Interfaces`}</p>
        </div>
        <div className="absolute contents left-[200px] top-[299px]" data-node-id="123:798">
          <div className="absolute bg-[#e3f2ff] h-[72px] left-[203.2px] top-[307px] w-[346.049px]" data-node-id="123:799" />
          <div className="absolute flex h-[74px] items-center justify-center left-[202.1px] top-[305px] w-[4px]" data-node-id="123:800">
            <div className="flex-none rotate-180">
              <div className="bg-[#b7d9fe] h-[74px] relative w-[4px]" />
            </div>
          </div>
          <div className="absolute flex items-center justify-center left-[200px] size-[8px] top-[299px]" data-node-id="123:801">
            <div className="flex-none rotate-180">
              <div className="relative size-[8px]">
                <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
              </div>
            </div>
          </div>
          <div className="absolute bg-[#b7d9fe] h-[74px] left-[547.7px] top-[307px] w-[4px]" data-node-id="123:802" />
          <div className="absolute left-[545.7px] size-[8px] top-[379px]" data-node-id="123:803">
            <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
          </div>
          <p className="[word-break:break-word] absolute font-['Poppins:ExtraBold'] h-[78px] leading-[normal] left-[209.8px] not-italic text-[#223956] text-[60px] top-[299px] tracking-[1.8px] w-[333.945px]" data-node-id="123:804">
            Front-End
          </p>
        </div>
        <p className="[word-break:break-word] absolute font-['Times_New_Roman:Regular'] leading-[normal] left-[135px] not-italic text-[#223956] text-[80px] top-[268px] tracking-[2.4px] whitespace-nowrap" data-node-id="123:805">{`e `}</p>
        <div className="absolute h-[307px] left-[1210px] top-[2583px] w-[292px]" data-node-id="123:806">
          <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector17} />
        </div>
        <div className="absolute h-[307px] left-[1171px] top-[4025px] w-[292px]" data-node-id="123:807">
          <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector17} />
        </div>
        <div className="absolute h-[307px] left-[-13px] top-[2848px] w-[292px]" data-node-id="123:808">
          <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector17} />
        </div>
        <div className="absolute h-[307px] left-[-13px] top-[5172px] w-[292px]" data-node-id="123:809">
          <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector17} />
        </div>
        <div className="absolute h-[307px] left-[-61px] top-[1443px] w-[292px]" data-node-id="123:810">
          <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector17} />
        </div>
        <div className="absolute bg-[#f7f6d8] border-20 border-[#f9dd8a] border-solid h-[914px] left-[81px] overflow-auto rounded-[80px] top-[1842px] w-[1286px]" data-node-id="123:811">
          <div className="[word-break:break-word] absolute contents left-[67px] top-[43px]" data-node-id="123:812">
            <p className="absolute font-['Poppins:ExtraBold'] h-[109px] leading-[normal] left-[77px] not-italic text-[#f9dd8a] text-[90px] top-[53px] tracking-[2.7px] w-[121px]" data-node-id="123:813">
              02
            </p>
            <div className="absolute font-['Times_New_Roman:Bold_Italic'] h-[181px] leading-[0] left-[223px] not-italic text-[#223956] text-[0px] top-[91px] tracking-[1.05px] w-[657px]" data-node-id="123:814">
              <p className="leading-[30px] mb-0 text-[35px]">Webcomic Interativa - Trilha isn’t a Lie</p>
              <p className="font-['Times_New_Roman:Regular'] leading-[34px] text-[25px]">Desenvolvido por: Equipe (2026.1) - Contribuição no desenvolvimento e interatividade.</p>
            </div>
            <a className="absolute block font-['Poppins:SemiBold_Italic'] h-[41px] italic leading-[0] left-[223px] text-[#223956] text-[20px] top-[206px] tracking-[0.6px] w-[384px]" href="https://vitoriadz.github.io/trilha-isnt-a-lie/" data-node-id="123:815" target="_blank">
              <p className="[text-underline-position:from-font] cursor-pointer decoration-from-font decoration-solid leading-[30px] underline">PROJETO.</p>
            </a>
          </div>
          <div className="absolute contents left-[78px] top-[295px]" data-node-id="123:816">
            <div className="absolute bg-[#f9dd8a] h-[45px] left-[313px] top-[312px] w-[284px]" data-node-id="123:817" />
            <p className="[word-break:break-word] absolute font-['Times_New_Roman:Bold_Italic'] h-[119px] leading-[50px] left-[88px] not-italic text-[#223956] text-[50px] top-[305px] tracking-[1.5px] w-[596px]" data-node-id="123:818">
              Descubra seu caminho no curso de Sistemas e Mídias Digitais!
            </p>
          </div>
          <div className="[word-break:break-word] absolute content-stretch flex flex-col font-['Poppins:SemiBold'] gap-[24px] h-[420px] items-end leading-[0] left-[140px] not-italic text-[#223956] text-[20px] top-[503px] tracking-[0.6px] w-[501px]" data-node-id="123:819">
            <p className="relative shrink-0 w-full" data-node-id="123:820">
              <span className="leading-[30px]">Experiência Interativa:</span>
              <span className="font-['Poppins:Regular'] leading-[30px]">{` Uma webcomic onde você controla as escolhas do personagem.`}</span>
            </p>
            <p className="relative shrink-0 w-full" data-node-id="123:821">
              <span className="leading-[30px]">{`Conheça as Trilhas: `}</span>
              <span className="font-['Poppins:Regular'] leading-[30px]">Explore as diferentes áreas de atuação do curso (Design, Sistemas, Audiovisual, Jogos).</span>
            </p>
            <p className="relative shrink-0 w-full" data-node-id="123:822">
              <span className="leading-[30px]">{`Aprenda Jogando: `}</span>
              <span className="font-['Poppins:Regular'] leading-[30px]">Uma forma divertida e envolvente de entender a grade curricular.</span>
            </p>
            <p className="relative shrink-0 w-full" data-node-id="123:823">
              <span className="leading-[30px]">{`Estilo Webcomic: `}</span>
              <span className="font-['Poppins:Regular'] leading-[30px]">Arte e história cativantes.</span>
            </p>
          </div>
          <div className="absolute h-[43px] left-[78px] top-[505px] w-[41px]" data-node-id="123:824">
            <div className="absolute inset-[0_0.55%_0_0]">
              <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgVector2} />
            </div>
          </div>
          <div className="absolute h-[43px] left-[78px] top-[587px] w-[41px]" data-node-id="123:825">
            <div className="absolute inset-[0_0.55%_0_0]">
              <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgVector2} />
            </div>
          </div>
          <div className="absolute h-[43px] left-[78px] top-[703px] w-[41px]" data-node-id="123:826">
            <div className="absolute inset-[0_0.55%_0_0]">
              <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgVector2} />
            </div>
          </div>
          <div className="absolute h-[43px] left-[78px] top-[778px] w-[41px]" data-node-id="123:827">
            <div className="absolute inset-[0_0.55%_0_0]">
              <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgVector2} />
            </div>
          </div>
          <div className="absolute h-[377px] left-[780px] overflow-clip top-[292px] w-[1705px]" data-node-id="123:828" data-name="mockups 1">
            <div className="absolute contents inset-[0_67.59%_0.04%_0.01%]" data-node-id="123:829" data-name="Clip path group">
              <div className="absolute contents inset-[0_67.59%_-0.04%_0]" data-node-id="123:832" data-name="Group">
                <div className="absolute contents inset-[0_67.59%_-0.04%_0]" data-node-id="123:833" data-name="Group">
                  <div className="absolute contents inset-[0_67.59%_-0.04%_0]" data-node-id="123:834" data-name="Clip path group">
                    <div className="absolute contents inset-[0_67.62%_0.12%_0.01%]" data-node-id="123:837" data-name="Group">
                      <div className="absolute contents inset-[0_67.62%_0.12%_0.01%]" data-node-id="123:838" data-name="Clip path group">
                        <div className="absolute contents inset-[0_67.61%_0.12%_0.01%]" data-node-id="123:841" data-name="Group">
                          <div className="absolute contents inset-[0_67.61%_0.12%_0.01%]" data-node-id="123:842" data-name="Mask group">
                            <div className="absolute contents inset-[0_67.61%_0.12%_0.01%]" data-node-id="123:847" data-name="Group">
                              <div className="absolute contents inset-[0_67.61%_0.12%_0.01%]" data-node-id="123:848" data-name="Group">
                                <div className="absolute inset-[0_67.61%_0.12%_0.01%] mask-position-[0.001px_0px,_-0.194px_0px,_0.001px_0px,_0px_0px] mask-size-[552.446px_376.846px,_552.64px_377.154px,_551.83px_376.531px,_552.058px_376.533px]" data-node-id="123:849" style={{ maskImage: `url("${imgRectangle}"), url("${imgRectangle1}"), url("${imgRectangle2}"), url("${imgRectangle3}")` }} data-name="Rectangle">
                                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                                    <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle4} />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[0_33.8%_0.04%_33.75%]" data-node-id="123:850" data-name="Clip path group">
              <div className="absolute contents inset-[0_33.8%_-0.04%_33.75%]" data-node-id="123:853" data-name="Group">
                <div className="absolute contents inset-[0_33.8%_-0.04%_33.75%]" data-node-id="123:854" data-name="Group">
                  <div className="absolute contents inset-[0_33.8%_-0.04%_33.75%]" data-node-id="123:855" data-name="Clip path group">
                    <div className="absolute contents inset-[0_33.84%_0.12%_33.79%]" data-node-id="123:858" data-name="Group">
                      <div className="absolute contents inset-[0_33.84%_0.12%_33.79%]" data-node-id="123:859" data-name="Clip path group">
                        <div className="absolute contents inset-[0_33.83%_0.12%_33.79%]" data-node-id="123:862" data-name="Group">
                          <div className="absolute contents inset-[0_33.83%_0.12%_33.79%]" data-node-id="123:863" data-name="Mask group">
                            <div className="absolute contents inset-[0_33.83%_0.12%_33.79%]" data-node-id="123:868" data-name="Group">
                              <div className="absolute contents inset-[0_33.83%_0.12%_33.79%]" data-node-id="123:869" data-name="Group">
                                <div className="absolute inset-[0_33.83%_0.12%_33.79%] mask-position-[-0.701px_0px,_-0.701px_0px,_0.001px_0px,_0px_0px] mask-size-[553.256px_376.846px,_553.256px_377.154px,_551.938px_376.531px,_552.058px_376.533px]" data-node-id="123:870" style={{ maskImage: `url("${imgRectangle5}"), url("${imgRectangle6}"), url("${imgRectangle7}"), url("${imgRectangle8}")` }} data-name="Rectangle">
                                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                                    <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle9} />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[0_0.03%_0.04%_67.57%]" data-node-id="123:871" data-name="Clip path group">
              <div className="absolute contents inset-[0_0.02%_-0.04%_67.57%]" data-node-id="123:874" data-name="Group">
                <div className="absolute contents inset-[0_0.02%_-0.04%_67.57%]" data-node-id="123:875" data-name="Group">
                  <div className="absolute contents inset-[0_0.02%_-0.04%_67.57%]" data-node-id="123:876" data-name="Clip path group">
                    <div className="absolute contents inset-[0_0.05%_0.12%_67.58%]" data-node-id="123:879" data-name="Group">
                      <div className="absolute contents inset-[0_0.05%_0.12%_67.58%]" data-node-id="123:880" data-name="Clip path group">
                        <div className="absolute contents inset-[0_0.05%_0.12%_67.58%]" data-node-id="123:883" data-name="Group">
                          <div className="absolute contents inset-[0_0.05%_0.12%_67.58%]" data-node-id="123:884" data-name="Mask group">
                            <div className="absolute contents inset-[0_0.05%_0.12%_67.58%]" data-node-id="123:889" data-name="Group">
                              <div className="absolute contents inset-[0_0.05%_0.12%_67.58%]" data-node-id="123:890" data-name="Group">
                                <div className="absolute inset-[0_0.05%_0.12%_67.58%] mask-position-[-0.109px_0px,_-0.109px_0px,_-0.001px_0px,_0px_0px] mask-size-[552.446px_376.846px,_552.64px_377.154px,_551.917px_376.531px,_552.058px_376.533px]" data-node-id="123:891" style={{ maskImage: `url("${imgRectangle}"), url("${imgRectangle1}"), url("${imgRectangle10}"), url("${imgRectangle11}")` }} data-name="Rectangle">
                                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                                    <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle12} />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute h-[365px] left-[828px] overflow-clip top-[609px] w-[1809px]" data-node-id="123:892" data-name="mockups (1) 1">
            <div className="absolute contents inset-[1.76%_67.59%_0.01%_0]" data-node-id="123:893" data-name="Clip path group">
              <div className="absolute contents inset-[1.76%_67.59%_0_0]" data-node-id="123:896" data-name="Group">
                <div className="absolute contents inset-[1.76%_67.59%_0_0]" data-node-id="123:897" data-name="Group">
                  <div className="absolute contents inset-[1.76%_67.59%_0_0]" data-node-id="123:898" data-name="Clip path group">
                    <div className="absolute contents inset-[1.78%_67.62%_0.16%_0]" data-node-id="123:901" data-name="Group">
                      <div className="absolute contents inset-[1.78%_67.62%_0.16%_0]" data-node-id="123:902" data-name="Clip path group">
                        <div className="absolute contents inset-[1.78%_67.61%_0.12%_0]" data-node-id="123:905" data-name="Group">
                          <div className="absolute contents inset-[1.78%_67.61%_0.12%_0]" data-node-id="123:906" data-name="Mask group">
                            <div className="absolute contents inset-[1.78%_67.61%_0.12%_0]" data-node-id="123:911" data-name="Group">
                              <div className="absolute contents inset-[1.78%_67.61%_0.12%_0]" data-node-id="123:912" data-name="Group">
                                <div className="absolute inset-[1.78%_67.61%_0.12%_0] mask-position-[0px_-0.076px,_0px_-0.076px,_0px_0px,_0px_0px] mask-size-[586.35px_358.531px,_586.35px_358.566px,_585.697px_357.906px,_585.866px_358.057px]" data-node-id="123:913" style={{ maskImage: `url("${imgRectangle13}"), url("${imgRectangle14}"), url("${imgRectangle15}"), url("${imgRectangle16}")` }} data-name="Rectangle">
                                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                                    <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle17} />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[1.76%_33.8%_0.01%_33.75%]" data-node-id="123:914" data-name="Clip path group">
              <div className="absolute contents inset-[1.76%_33.8%_0_33.75%]" data-node-id="123:917" data-name="Group">
                <div className="absolute contents inset-[1.76%_33.8%_0_33.75%]" data-node-id="123:918" data-name="Group">
                  <div className="absolute contents inset-[1.76%_33.8%_0_33.75%]" data-node-id="123:919" data-name="Clip path group">
                    <div className="absolute contents inset-[1.78%_33.84%_0.16%_33.79%]" data-node-id="123:922" data-name="Group">
                      <div className="absolute contents inset-[1.78%_33.84%_0.16%_33.79%]" data-node-id="123:923" data-name="Clip path group">
                        <div className="absolute contents inset-[1.78%_33.83%_0.12%_33.79%]" data-node-id="123:926" data-name="Group">
                          <div className="absolute contents inset-[1.78%_33.83%_0.12%_33.79%]" data-node-id="123:927" data-name="Mask group">
                            <div className="absolute contents inset-[1.78%_33.83%_0.12%_33.79%]" data-node-id="123:932" data-name="Group">
                              <div className="absolute contents inset-[1.78%_33.83%_0.12%_33.79%]" data-node-id="123:933" data-name="Group">
                                <div className="absolute inset-[1.78%_33.83%_0.12%_33.79%] mask-position-[-0.677px_-0.076px,_-0.677px_-0.076px,_0.002px_0px,_0px_0px] mask-size-[587.003px_358.531px,_587.003px_358.566px,_585.671px_357.906px,_585.866px_358.057px]" data-node-id="123:934" style={{ maskImage: `url("${imgRectangle18}"), url("${imgRectangle19}"), url("${imgRectangle20}"), url("${imgRectangle21}")` }} data-name="Rectangle">
                                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                                    <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle22} />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[0.01%_0.02%_1.76%_67.57%]" data-node-id="123:935" data-name="Clip path group">
              <div className="absolute contents inset-[0_0.02%_1.76%_67.57%]" data-node-id="123:938" data-name="Group">
                <div className="absolute contents inset-[0_0.02%_1.76%_67.57%]" data-node-id="123:939" data-name="Group">
                  <div className="absolute contents inset-[0_0.02%_1.76%_67.57%]" data-node-id="123:940" data-name="Clip path group">
                    <div className="absolute contents inset-[0.01%_0.03%_1.92%_67.58%]" data-node-id="123:943" data-name="Group">
                      <div className="absolute contents inset-[0.01%_0.03%_1.92%_67.58%]" data-node-id="123:944" data-name="Clip path group">
                        <div className="absolute contents inset-[0.01%_0.03%_1.89%_67.58%]" data-node-id="123:947" data-name="Group">
                          <div className="absolute contents inset-[0.01%_0.03%_1.89%_67.58%]" data-node-id="123:948" data-name="Mask group">
                            <div className="absolute contents inset-[0.01%_0.03%_1.89%_67.58%]" data-node-id="123:953" data-name="Group">
                              <div className="absolute contents inset-[0.01%_0.03%_1.89%_67.58%]" data-node-id="123:954" data-name="Group">
                                <div className="absolute inset-[0.01%_0.03%_1.89%_67.58%] mask-position-[-0.188px_-0.002px,_-0.188px_-0.033px,_0.001px_-0.002px,_0px_0px] mask-size-[586.35px_358.534px,_586.35px_358.566px,_585.865px_357.949px,_585.866px_358.057px]" data-node-id="123:955" style={{ maskImage: `url("${imgRectangle23}"), url("${imgRectangle14}"), url("${imgRectangle24}"), url("${imgRectangle25}")` }} data-name="Rectangle">
                                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                                    <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle26} />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bg-[#f7f6d8] border-20 border-[#f9dd8a] border-solid h-[914px] left-[81px] overflow-x-auto overflow-y-clip rounded-[80px] top-[4157px] w-[1286px]" data-node-id="123:956">
          <div className="[word-break:break-word] absolute contents left-[67px] top-[43px]" data-node-id="123:957">
            <p className="absolute font-['Poppins:ExtraBold'] h-[109px] leading-[normal] left-[77px] not-italic text-[#f9dd8a] text-[90px] top-[53px] tracking-[2.7px] w-[126px]" data-node-id="123:958">
              04
            </p>
            <div className="absolute font-['Times_New_Roman:Bold_Italic'] h-[181px] leading-[0] left-[223px] not-italic text-[#223956] text-[0px] top-[91px] tracking-[1.05px] w-[657px]" data-node-id="123:959">
              <p className="leading-[30px] mb-0 text-[35px]">Website - Olhar Sob o Microscópio</p>
              <p className="font-['Times_New_Roman:Regular'] leading-[34px] text-[25px]">Desenvolvido por: Equipe Athene (2025) - Contribuição na liderança da equipe e desenvolvimento front-end.</p>
            </div>
            <a className="absolute block font-['Poppins:SemiBold_Italic'] h-[41px] italic leading-[0] left-[223px] text-[#223956] text-[20px] top-[206px] tracking-[0.6px] w-[384px]" href="https://github.com/AtheneTech/olharsobomicroscopio" data-node-id="123:960" target="_blank">
              <p className="[text-underline-position:from-font] cursor-pointer decoration-from-font decoration-solid leading-[30px] underline">REPOSITÓRIO DO PROJETO</p>
            </a>
            <a className="absolute block font-['Poppins:SemiBold_Italic'] h-[41px] italic leading-[0] left-[527px] text-[#223956] text-[20px] top-[207px] tracking-[0.6px] w-[384px]" href="https://olharsobomicroscopio.vercel.app/exposicao/2025" data-node-id="123:961" target="_blank">
              <p className="[text-underline-position:from-font] cursor-pointer decoration-from-font decoration-solid leading-[30px] underline">SITE</p>
            </a>
          </div>
          <div className="absolute contents left-[78px] top-[295px]" data-node-id="123:962">
            <div className="absolute bg-[#f9dd8a] h-[45px] left-[193px] top-[313px] w-[394px]" data-node-id="123:963" />
            <p className="[word-break:break-word] absolute font-['Times_New_Roman:Bold_Italic'] h-[119px] leading-[50px] left-[88px] not-italic text-[#223956] text-[50px] top-[305px] tracking-[1.5px] w-[777px]" data-node-id="123:964">
              Uma jornada imersiva ao mundo invisível, revelando a beleza e a complexidade sob as lentes.
            </p>
          </div>
          <div className="[word-break:break-word] absolute content-stretch flex flex-col font-['Poppins:SemiBold'] gap-[24px] h-[420px] items-end leading-[0] left-[140px] not-italic text-[#223956] text-[20px] top-[503px] tracking-[0.6px] w-[501px]" data-node-id="123:965">
            <p className="relative shrink-0 w-full" data-node-id="123:966">
              <span className="leading-[30px]">{`Exposição de Arte e Ciência: `}</span>
              <span className="font-['Poppins:Regular'] leading-[30px]">Imagens fascinantes do universo microscópico.</span>
            </p>
            <p className="relative shrink-0 w-full" data-node-id="123:967">
              <span className="leading-[30px]">{`Interatividade e Educação: `}</span>
              <span className="font-['Poppins:Regular'] leading-[30px]">Aprenda sobre a ciência por trás das imagens e explore o mundo microscópico de forma interativa.</span>
            </p>
            <p className="relative shrink-0 w-full" data-node-id="123:968">
              <span className="leading-[30px]">Tecnologia Moderna:</span>
              <span className="font-['Poppins:Regular'] leading-[30px]">{` Desenvolvimento front-end com React, Vite e Framer Motion.`}</span>
            </p>
            <p className="relative shrink-0 w-full" data-node-id="123:969">
              <span className="leading-[30px]">{`Conteúdo Bianual: `}</span>
              <span className="font-['Poppins:Regular'] leading-[30px]">Novas temáticas e exposições a cada edição.</span>
            </p>
          </div>
          <div className="absolute h-[43px] left-[78px] top-[505px] w-[41px]" data-node-id="123:970">
            <div className="absolute inset-[0_0.55%_0_0]">
              <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgVector2} />
            </div>
          </div>
          <div className="absolute h-[43px] left-[78px] top-[587px] w-[41px]" data-node-id="123:971">
            <div className="absolute inset-[0_0.55%_0_0]">
              <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgVector2} />
            </div>
          </div>
          <div className="absolute h-[43px] left-[78px] top-[703px] w-[41px]" data-node-id="123:972">
            <div className="absolute inset-[0_0.55%_0_0]">
              <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgVector2} />
            </div>
          </div>
          <div className="absolute h-[43px] left-[78px] top-[793px] w-[41px]" data-node-id="123:973">
            <div className="absolute inset-[0_0.55%_0_0]">
              <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgVector2} />
            </div>
          </div>
          <div className="absolute border-4 border-[#f9dd8a] border-solid h-[690px] left-[860px] overflow-clip rounded-[10px] top-[161px] w-[1565px]" data-node-id="123:974" data-name="mockups (2) 1">
            <div className="absolute contents inset-[-2px_calc(66.73%+0.67px)_calc(64.57%+0.58px)_calc(0.04%-2px)]" data-node-id="123:975" data-name="Clip path group">
              <div className="absolute contents inset-[0_66.73%_64.53%_0.02%]" data-node-id="123:978" data-name="Group">
                <div className="absolute contents inset-[0_66.73%_64.53%_0.02%]" data-node-id="123:979" data-name="Group">
                  <div className="absolute inset-[0_66.73%_64.53%_0.02%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0.239px_0px] mask-size-[520.044px_244.496px]" data-node-id="123:980" style={{ maskImage: `url("${imgRectangle27}")` }} data-name="Rectangle">
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle28} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[calc(35.45%-0.58px)_calc(66.73%+0.67px)_calc(35.54%-0.58px)_calc(0.04%-2px)]" data-node-id="123:981" data-name="Clip path group">
              <div className="absolute contents inset-[29.66%_66.73%_35.53%_0.02%]" data-node-id="123:984" data-name="Group">
                <div className="absolute contents inset-[29.66%_66.73%_35.53%_0.02%]" data-node-id="123:985" data-name="Group">
                  <div className="absolute inset-[29.66%_66.73%_35.53%_0.02%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0.239px_39.895px] mask-size-[520.044px_200.176px]" data-node-id="123:986" style={{ maskImage: `url("${imgRectangle29}")` }} data-name="Rectangle">
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle30} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[calc(64.49%+0.58px)_calc(66.71%+0.67px)_calc(0.14%-1.99px)_-2px]" data-node-id="123:987" data-name="Clip path group">
              <div className="absolute contents inset-[64.49%_66.69%_0.14%_0]" data-node-id="123:990" data-name="Group">
                <div className="absolute contents inset-[64.49%_66.69%_0.14%_0]" data-node-id="123:991" data-name="Group">
                  <div className="absolute inset-[64.49%_66.69%_0.14%_0] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0.001px_0px] mask-size-[521px_244px]" data-node-id="123:992" style={{ maskImage: `url("${imgRectangle31}")` }} data-name="Rectangle">
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle32} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[-2px_calc(33.16%-0.67px)_calc(64.57%+0.58px)_calc(33.28%-0.67px)]" data-node-id="123:993" data-name="Clip path group">
              <div className="absolute contents inset-[-0.79%_33.16%_64.55%_33.28%]" data-node-id="123:996" data-name="Group">
                <div className="absolute contents inset-[-0.79%_33.16%_64.55%_33.28%]" data-node-id="123:997" data-name="Group">
                  <div className="absolute inset-[-0.79%_33.16%_64.55%_33.28%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_5.418px] mask-size-[525.212px_244.496px]" data-node-id="123:998" style={{ maskImage: `url("${imgRectangle33}")` }} data-name="Rectangle">
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle34} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[-2px_calc(0.06%-2px)_calc(64.57%+0.58px)_calc(66.83%+0.67px)]" data-node-id="123:999" data-name="Clip path group">
              <div className="absolute contents inset-[0_0.04%_64.53%_66.83%]" data-node-id="123:1002" data-name="Group">
                <div className="absolute contents inset-[0_0.04%_64.53%_66.83%]" data-node-id="123:1003" data-name="Group">
                  <div className="absolute inset-[0_0.04%_64.53%_66.83%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[518.243px_244.496px]" data-node-id="123:1004" style={{ maskImage: `url("${imgRectangle35}")` }} data-name="Rectangle">
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle36} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[calc(35.45%-0.58px)_calc(33.16%-0.67px)_calc(35.53%-0.58px)_calc(33.28%-0.67px)]" data-node-id="123:1005" data-name="Clip path group">
              <div className="absolute contents inset-[31.84%_33.16%_33.35%_33.28%]" data-node-id="123:1008" data-name="Group">
                <div className="absolute contents inset-[31.84%_33.16%_33.35%_33.28%]" data-node-id="123:1009" data-name="Group">
                  <div className="absolute inset-[31.84%_33.16%_33.35%_33.28%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_24.885px] mask-size-[525.167px_200.281px]" data-node-id="123:1010" style={{ maskImage: `url("${imgRectangle37}")` }} data-name="Rectangle">
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle38} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[calc(64.5%+0.58px)_calc(33.16%-0.67px)_calc(0.14%-1.99px)_calc(33.28%-0.67px)]" data-node-id="123:1011" data-name="Clip path group">
              <div className="absolute contents inset-[64.5%_32.87%_0.14%_32.97%]" data-node-id="123:1014" data-name="Group">
                <div className="absolute contents inset-[64.5%_32.87%_0.14%_32.97%]" data-node-id="123:1015" data-name="Group">
                  <div className="absolute inset-[64.5%_32.87%_0.14%_32.97%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[4.811px_0px] mask-size-[525.167px_243.965px]" data-node-id="123:1016" style={{ maskImage: `url("${imgRectangle39}")` }} data-name="Rectangle">
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle40} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[calc(64.5%+0.58px)_calc(0.04%-2px)_calc(0.14%-1.99px)_calc(66.83%+0.67px)]" data-node-id="123:1017" data-name="Clip path group">
              <div className="absolute contents inset-[64.5%_-0.93%_0.14%_66.83%]" data-node-id="123:1020" data-name="Group">
                <div className="absolute contents inset-[64.5%_-0.93%_0.14%_66.83%]" data-node-id="123:1021" data-name="Group">
                  <div className="absolute inset-[64.5%_-0.93%_0.14%_66.83%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[518.481px_243.965px]" data-node-id="123:1022" style={{ maskImage: `url("${imgRectangle41}")` }} data-name="Rectangle">
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle42} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[calc(35.45%-0.58px)_calc(0.04%-2px)_calc(35.53%-0.58px)_calc(66.83%+0.67px)]" data-node-id="123:1023" data-name="Clip path group">
              <div className="absolute contents inset-[29.5%_-2.51%_35.3%_65.63%]" data-node-id="123:1026" data-name="Group">
                <div className="absolute contents inset-[29.5%_-2.51%_35.3%_65.63%]" data-node-id="123:1027" data-name="Group">
                  <div className="absolute inset-[29.5%_-2.51%_35.3%_65.63%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[18.808px_41.014px] mask-size-[518.481px_200.281px]" data-node-id="123:1028" style={{ maskImage: `url("${imgRectangle43}")` }} data-name="Rectangle">
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle44} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bg-[#f7f6d8] border-20 border-[#f9dd8a] border-solid h-[975px] left-[81px] overflow-auto rounded-[80px] top-[2969px] w-[1286px]" data-node-id="123:1029">
          <div className="[word-break:break-word] absolute contents left-[67px] top-[43px]" data-node-id="123:1030">
            <p className="absolute font-['Poppins:ExtraBold'] h-[109px] leading-[normal] left-[77px] not-italic text-[#f9dd8a] text-[90px] top-[53px] tracking-[2.7px] w-[121px]" data-node-id="123:1031">
              03
            </p>
            <div className="absolute font-['Times_New_Roman:Bold_Italic'] h-[181px] leading-[0] left-[223px] not-italic text-[#223956] text-[0px] top-[91px] tracking-[1.05px] w-[657px]" data-node-id="123:1032">
              <p className="leading-[30px] mb-0 text-[35px]">App (Swift) - Bleu Project</p>
              <p className="font-['Times_New_Roman:Regular'] leading-[34px] text-[25px]">Desenvolvido por: Equipe (2022.2) - Contribuição no desenvolvimento da interface e do app.</p>
            </div>
            <a className="absolute block font-['Poppins:SemiBold_Italic'] h-[41px] italic leading-[0] left-[223px] text-[#223956] text-[20px] top-[206px] tracking-[0.6px] w-[384px]" href="https://github.com/vitoriadz/Bleu-Project" data-node-id="123:1033" target="_blank">
              <p className="[text-underline-position:from-font] cursor-pointer decoration-from-font decoration-solid leading-[30px] underline">REPOSITÓRIO DO PROJETO.</p>
            </a>
          </div>
          <div className="absolute contents left-[78px] top-[295px]" data-node-id="123:1034">
            <div className="absolute bg-[#f9dd8a] h-[45px] left-[180px] top-[312px] w-[317px]" data-node-id="123:1035" />
            <p className="[word-break:break-word] absolute font-['Times_New_Roman:Bold_Italic'] h-[119px] leading-[50px] left-[88px] not-italic text-[#223956] text-[50px] top-[305px] tracking-[1.5px] w-[596px]" data-node-id="123:1036">
              Seu espaço seguro para plantar felicidade e entender seus dias.
            </p>
          </div>
          <div className="[word-break:break-word] absolute content-stretch flex flex-col font-['Poppins:SemiBold'] gap-[24px] h-[420px] items-end leading-[0] left-[140px] not-italic text-[#223956] text-[20px] top-[503px] tracking-[0.6px] w-[501px]" data-node-id="123:1037">
            <p className="relative shrink-0 w-full" data-node-id="123:1038">
              <span className="leading-[30px]">{`Plantando Flores: `}</span>
              <span className="font-['Poppins:Regular'] leading-[30px]">Registre momentos felizes com fotos e frases para se lembrar em dias difíceis.</span>
            </p>
            <p className="relative shrink-0 w-full" data-node-id="123:1039">
              <span className="leading-[30px]">{`Mood do Dia: `}</span>
              <span className="font-['Poppins:Regular'] leading-[30px]">Expresse suas emoções diariamente escolhendo um avatar que te represente.</span>
            </p>
            <p className="relative shrink-0 w-full" data-node-id="123:1040">
              <span className="leading-[30px]">{`Estética Espacial: `}</span>
              <span className="font-['Poppins:Regular'] leading-[30px]">Explore planetas que representam diferentes atividades e sentimentos.</span>
            </p>
            <p className="relative shrink-0 w-full" data-node-id="123:1041">
              <span className="leading-[30px]">{`Acompanhe sua Jornada: `}</span>
              <span className="font-['Poppins:Regular'] leading-[30px]">Visualize sua evolução e momentos marcantes.</span>
            </p>
          </div>
          <div className="absolute h-[43px] left-[78px] top-[505px] w-[41px]" data-node-id="123:1042">
            <div className="absolute inset-[0_0.55%_0_0]">
              <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgVector2} />
            </div>
          </div>
          <div className="absolute h-[43px] left-[78px] top-[617px] w-[41px]" data-node-id="123:1043">
            <div className="absolute inset-[0_0.55%_0_0]">
              <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgVector2} />
            </div>
          </div>
          <div className="absolute h-[43px] left-[78px] top-[735px] w-[41px]" data-node-id="123:1044">
            <div className="absolute inset-[0_0.55%_0_0]">
              <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgVector2} />
            </div>
          </div>
          <div className="absolute h-[43px] left-[78px] top-[847px] w-[41px]" data-node-id="123:1045">
            <div className="absolute inset-[0_0.55%_0_0]">
              <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgVector2} />
            </div>
          </div>
          <div className="absolute h-[486px] left-[695px] overflow-clip top-[199px] w-[771px]" data-node-id="123:1046" data-name="mockups (3) 2">
            <div className="absolute contents inset-[0.39%_68.82%_0.74%_0.67%]" data-node-id="123:1047" data-name="Clip path group">
              <div className="absolute contents inset-[0.49%_68.85%_0.75%_0.7%]" data-node-id="123:1050" data-name="Group">
                <div className="absolute contents inset-[0.49%_68.85%_0.75%_0.7%]" data-node-id="123:1051" data-name="Clip path group">
                  <div className="absolute contents inset-[0.34%_68.74%_0.73%_0.65%]" data-node-id="123:1054" data-name="Group">
                    <div className="absolute contents inset-[0.34%_68.74%_0.73%_0.65%]" data-node-id="123:1055" data-name="Group">
                      <div className="absolute contents inset-[0.34%_68.74%_0.73%_0.65%]" data-node-id="123:1056" data-name="Clip path group">
                        <div className="absolute contents inset-[0.45%_68.84%_0.74%_0.7%]" data-node-id="123:1059" data-name="Group">
                          <div className="absolute contents inset-[0.45%_68.84%_0.74%_0.7%]" data-node-id="123:1060" data-name="Clip path group">
                            <div className="absolute contents inset-[0.49%_68.85%_0.75%_0.7%]" data-node-id="123:1063" data-name="Group">
                              <div className="absolute contents inset-[0.49%_68.85%_0.75%_0.7%]" data-node-id="123:1064" data-name="Clip path group">
                                <div className="absolute inset-[-22%] mask-position-[174.791px_108.834px,_174.993px_109.295px,_174.606px_108.584px,_174.989px_109.113px,_174.993px_109.295px] mask-size-[235.231px_480.479px,_234.825px_479.957px,_236.016px_480.801px,_234.851px_480.2px,_234.825px_479.957px]" data-node-id="123:1067" style={{ maskImage: `url("${imgGroup}"), url("${imgGroup1}"), url("${imgGroup2}"), url("${imgGroup3}"), url("${imgGroup4}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup5} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[2.95%_70.36%_3.12%_2.28%]" data-node-id="123:1069" data-name="Clip path group">
              <div className="absolute contents inset-[3.01%_70.43%_3.15%_2.3%]" data-node-id="123:1072" data-name="Group">
                <div className="absolute contents inset-[3.01%_70.43%_3.15%_2.3%]" data-node-id="123:1073" data-name="Clip path group">
                  <div className="absolute contents inset-[2.91%_70.36%_3.12%_2.26%]" data-node-id="123:1076" data-name="Group">
                    <div className="absolute contents inset-[2.91%_70.36%_3.12%_2.26%]" data-node-id="123:1077" data-name="Group">
                      <div className="absolute contents inset-[2.91%_70.36%_3.12%_2.26%]" data-node-id="123:1078" data-name="Clip path group">
                        <div className="absolute contents inset-[3.08%_70.39%_3.14%_2.28%]" data-node-id="123:1081" data-name="Group">
                          <div className="absolute contents inset-[3.08%_70.39%_3.14%_2.28%]" data-node-id="123:1082" data-name="Clip path group">
                            <div className="absolute contents inset-[3.01%_70.43%_3.15%_2.3%]" data-node-id="123:1085" data-name="Group">
                              <div className="absolute contents inset-[3.01%_70.43%_3.15%_2.3%]" data-node-id="123:1086" data-name="Clip path group">
                                <div className="absolute contents inset-[3.01%_70.21%_3.05%_2.13%]" data-node-id="123:1089" data-name="Group">
                                  <div className="absolute contents inset-[3.01%_70.21%_3.05%_2.13%]" data-node-id="123:1090" data-name="Mask group">
                                    <div className="absolute contents inset-[3.01%_70.21%_3.05%_2.13%]" data-node-id="123:1095" data-name="Group">
                                      <div className="absolute contents inset-[3.01%_70.21%_3.05%_2.13%]" data-node-id="123:1096" data-name="Group">
                                        <div className="absolute inset-[3.01%_70.21%_3.05%_2.13%] mask-position-[1.18px_-0.254px,_1.293px_0px,_1.03px_-0.469px,_1.18px_0.363px,_1.293px_0px,_0px_0px] mask-size-[210.936px_456.463px,_210.262px_456.08px,_211.085px_456.678px,_210.669px_455.775px,_210.262px_456.08px,_213.236px_456.551px]" data-node-id="123:1097" style={{ maskImage: `url("${imgRectangle45}"), url("${imgRectangle46}"), url("${imgRectangle47}"), url("${imgRectangle48}"), url("${imgRectangle49}"), url("${imgRectangle50}")` }} data-name="Rectangle">
                                          <div className="absolute inset-0 overflow-hidden pointer-events-none">
                                            <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle51} />
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[3.77%_82.11%_95.27%_13.58%]" data-node-id="123:1098" data-name="Clip path group">
              <div className="absolute contents inset-[3.81%_82.14%_95.36%_13.64%]" data-node-id="123:1101" data-name="Group">
                <div className="absolute contents inset-[3.81%_82.14%_95.36%_13.64%]" data-node-id="123:1102" data-name="Clip path group">
                  <div className="absolute contents inset-[3.77%_82.11%_95.21%_13.58%]" data-node-id="123:1105" data-name="Group">
                    <div className="absolute contents inset-[3.77%_82.11%_95.21%_13.58%]" data-node-id="123:1106" data-name="Group">
                      <div className="absolute contents inset-[3.77%_82.11%_95.21%_13.58%]" data-node-id="123:1107" data-name="Clip path group">
                        <div className="absolute contents inset-[3.77%_82.12%_95.32%_13.61%]" data-node-id="123:1110" data-name="Group">
                          <div className="absolute contents inset-[3.77%_82.12%_95.32%_13.61%]" data-node-id="123:1111" data-name="Clip path group">
                            <div className="absolute contents inset-[3.81%_82.14%_95.36%_13.64%]" data-node-id="123:1114" data-name="Group">
                              <div className="absolute contents inset-[3.81%_82.14%_95.36%_13.64%]" data-node-id="123:1115" data-name="Clip path group">
                                <div className="absolute inset-[-22%] mask-position-[274.331px_125.219px,_274.786px_125.445px,_274.331px_125.219px,_274.588px_125.262px,_274.786px_125.447px] mask-size-[33.242px_4.67px,_32.511px_4.039px,_33.242px_4.991px,_32.868px_4.387px,_32.511px_4.039px]" data-node-id="123:1118" style={{ maskImage: `url("${imgGroup6}"), url("${imgGroup7}"), url("${imgGroup8}"), url("${imgGroup9}"), url("${imgGroup10}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup11} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[3.59%_79.98%_95.08%_19.19%]" data-node-id="123:1120" data-name="Clip path group">
              <div className="absolute contents inset-[3.62%_80.03%_95.16%_19.2%]" data-node-id="123:1123" data-name="Group">
                <div className="absolute contents inset-[3.62%_80.03%_95.16%_19.2%]" data-node-id="123:1124" data-name="Clip path group">
                  <div className="absolute contents inset-[3.59%_79.95%_95.04%_19.19%]" data-node-id="123:1127" data-name="Group">
                    <div className="absolute contents inset-[3.59%_79.95%_95.04%_19.19%]" data-node-id="123:1128" data-name="Group">
                      <div className="absolute contents inset-[3.59%_79.95%_95.04%_19.19%]" data-node-id="123:1129" data-name="Clip path group">
                        <div className="absolute contents inset-[3.61%_80.03%_95.16%_19.2%]" data-node-id="123:1132" data-name="Group">
                          <div className="absolute contents inset-[3.61%_80.03%_95.16%_19.2%]" data-node-id="123:1133" data-name="Clip path group">
                            <div className="absolute contents inset-[3.62%_80.03%_95.16%_19.2%]" data-node-id="123:1136" data-name="Group">
                              <div className="absolute contents inset-[3.62%_80.03%_95.16%_19.2%]" data-node-id="123:1137" data-name="Clip path group">
                                <div className="absolute inset-[-22%] mask-position-[317.546px_124.387px,_317.62px_124.498px,_317.546px_124.387px,_317.614px_124.465px,_317.62px_124.498px] mask-size-[6.415px_6.46px,_5.934px_5.938px,_6.648px_6.655px,_5.976px_5.982px,_5.934px_5.938px]" data-node-id="123:1140" style={{ maskImage: `url("${imgGroup12}"), url("${imgGroup13}"), url("${imgGroup14}"), url("${imgGroup15}"), url("${imgGroup16}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup17} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[13.19%_99.58%_82.67%_0.05%]" data-node-id="123:1142" data-name="Clip path group">
              <div className="absolute contents inset-[13.2%_99.61%_82.7%_0.05%]" data-node-id="123:1145" data-name="Group">
                <div className="absolute contents inset-[13.2%_99.61%_82.7%_0.05%]" data-node-id="123:1146" data-name="Clip path group">
                  <div className="absolute contents inset-[13.18%_99.57%_82.54%_0]" data-node-id="123:1149" data-name="Group">
                    <div className="absolute contents inset-[13.18%_99.57%_82.54%_0]" data-node-id="123:1150" data-name="Group">
                      <div className="absolute contents inset-[13.18%_99.57%_82.54%_0]" data-node-id="123:1151" data-name="Clip path group">
                        <div className="absolute contents inset-[13.19%_99.59%_82.69%_0.05%]" data-node-id="123:1154" data-name="Group">
                          <div className="absolute contents inset-[13.19%_99.59%_82.69%_0.05%]" data-node-id="123:1155" data-name="Clip path group">
                            <div className="absolute contents inset-[13.2%_99.61%_82.7%_0.05%]" data-node-id="123:1158" data-name="Group">
                              <div className="absolute contents inset-[13.2%_99.61%_82.7%_0.05%]" data-node-id="123:1159" data-name="Clip path group">
                                <div className="absolute inset-[0_68.2%_0.15%_0.05%] mask-position-[0px_64.127px,_0px_64.137px,_-0.39px_64.053px,_0px_64.127px,_0px_64.137px] mask-size-[2.87px_20.101px,_2.61px_19.955px,_3.324px_20.796px,_2.789px_20.014px,_2.61px_19.955px]" data-node-id="123:1162" style={{ maskImage: `url("${imgGroup18}"), url("${imgGroup19}"), url("${imgGroup20}"), url("${imgGroup21}"), url("${imgGroup22}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup23} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[20.29%_99.58%_72.23%_0.05%]" data-node-id="123:1164" data-name="Clip path group">
              <div className="absolute contents inset-[20.36%_99.61%_72.24%_0.05%]" data-node-id="123:1167" data-name="Group">
                <div className="absolute contents inset-[20.36%_99.61%_72.24%_0.05%]" data-node-id="123:1168" data-name="Clip path group">
                  <div className="absolute contents inset-[20.2%_99.57%_72.1%_0]" data-node-id="123:1171" data-name="Group">
                    <div className="absolute contents inset-[20.2%_99.57%_72.1%_0]" data-node-id="123:1172" data-name="Group">
                      <div className="absolute contents inset-[20.2%_99.57%_72.1%_0]" data-node-id="123:1173" data-name="Clip path group">
                        <div className="absolute contents inset-[20.35%_99.59%_72.23%_0.05%]" data-node-id="123:1176" data-name="Group">
                          <div className="absolute contents inset-[20.35%_99.59%_72.23%_0.05%]" data-node-id="123:1177" data-name="Clip path group">
                            <div className="absolute contents inset-[20.36%_99.61%_72.24%_0.05%]" data-node-id="123:1180" data-name="Group">
                              <div className="absolute contents inset-[20.36%_99.61%_72.24%_0.05%]" data-node-id="123:1181" data-name="Clip path group">
                                <div className="absolute inset-[0_68.2%_0.15%_0.05%] mask-position-[0px_98.582px,_0px_98.934px,_-0.39px_98.154px,_0px_98.893px,_0px_98.936px] mask-size-[2.87px_36.37px,_2.61px_35.987px,_3.324px_37.433px,_2.789px_36.061px,_2.61px_35.987px]" data-node-id="123:1184" style={{ maskImage: `url("${imgGroup24}"), url("${imgGroup25}"), url("${imgGroup26}"), url("${imgGroup27}"), url("${imgGroup28}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup23} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[29.34%_99.58%_63.17%_0.05%]" data-node-id="123:1186" data-name="Clip path group">
              <div className="absolute contents inset-[29.38%_99.61%_63.2%_0.05%]" data-node-id="123:1189" data-name="Group">
                <div className="absolute contents inset-[29.38%_99.61%_63.2%_0.05%]" data-node-id="123:1190" data-name="Clip path group">
                  <div className="absolute contents inset-[29.27%_99.57%_63.03%_0]" data-node-id="123:1193" data-name="Group">
                    <div className="absolute contents inset-[29.27%_99.57%_63.03%_0]" data-node-id="123:1194" data-name="Group">
                      <div className="absolute contents inset-[29.27%_99.57%_63.03%_0]" data-node-id="123:1195" data-name="Clip path group">
                        <div className="absolute contents inset-[29.37%_99.59%_63.17%_0.05%]" data-node-id="123:1198" data-name="Group">
                          <div className="absolute contents inset-[29.37%_99.59%_63.17%_0.05%]" data-node-id="123:1199" data-name="Clip path group">
                            <div className="absolute contents inset-[29.38%_99.61%_63.2%_0.05%]" data-node-id="123:1202" data-name="Group">
                              <div className="absolute contents inset-[29.38%_99.61%_63.2%_0.05%]" data-node-id="123:1203" data-name="Clip path group">
                                <div className="absolute inset-[0_68.2%_0.15%_0.05%] mask-position-[0px_142.609px,_0px_142.762px,_-0.39px_142.242px,_0px_142.76px,_0px_142.764px] mask-size-[2.87px_36.373px,_2.61px_36.107px,_3.324px_37.433px,_2.789px_36.225px,_2.61px_36.107px]" data-node-id="123:1206" style={{ maskImage: `url("${imgGroup29}"), url("${imgGroup30}"), url("${imgGroup26}"), url("${imgGroup31}"), url("${imgGroup32}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup23} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[22.76%_68.2%_65.25%_31.43%]" data-node-id="123:1208" data-name="Clip path group">
              <div className="absolute contents inset-[22.8%_68.2%_65.3%_31.46%]" data-node-id="123:1211" data-name="Group">
                <div className="absolute contents inset-[22.8%_68.2%_65.3%_31.46%]" data-node-id="123:1212" data-name="Clip path group">
                  <div className="absolute contents inset-[22.76%_68.09%_65.25%_31.37%]" data-node-id="123:1215" data-name="Group">
                    <div className="absolute contents inset-[22.76%_68.09%_65.25%_31.37%]" data-node-id="123:1216" data-name="Group">
                      <div className="absolute contents inset-[22.76%_68.09%_65.25%_31.37%]" data-node-id="123:1217" data-name="Clip path group">
                        <div className="absolute contents inset-[22.77%_68.2%_65.29%_31.44%]" data-node-id="123:1220" data-name="Group">
                          <div className="absolute contents inset-[22.77%_68.2%_65.29%_31.44%]" data-node-id="123:1221" data-name="Clip path group">
                            <div className="absolute contents inset-[22.8%_68.2%_65.3%_31.46%]" data-node-id="123:1224" data-name="Group">
                              <div className="absolute contents inset-[22.8%_68.2%_65.3%_31.46%]" data-node-id="123:1225" data-name="Clip path group">
                                <div className="absolute inset-[0_68.2%_0.15%_0.05%] mask-position-[241.924px_110.633px,_242.181px_110.813px,_241.444px_110.633px,_242.022px_110.656px,_242.181px_110.813px] mask-size-[2.87px_58.229px,_2.613px_57.842px,_4.155px_58.229px,_2.772px_58.024px,_2.613px_57.842px]" data-node-id="123:1228" style={{ maskImage: `url("${imgGroup33}"), url("${imgGroup34}"), url("${imgGroup35}"), url("${imgGroup36}"), url("${imgGroup37}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup38} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[0_68.53%_0.21%_0.32%]" data-node-id="123:1230" data-name="Clip path group">
              <div className="absolute contents inset-[0_68.54%_0.27%_0.39%]" data-node-id="123:1233" data-name="Group">
                <div className="absolute contents inset-[0_68.54%_0.27%_0.39%]" data-node-id="123:1234" data-name="Clip path group">
                  <div className="absolute contents inset-[0_68.53%_0.21%_0.32%]" data-node-id="123:1237" data-name="Group">
                    <div className="absolute contents inset-[0_68.53%_0.21%_0.32%]" data-node-id="123:1238" data-name="Group">
                      <div className="absolute contents inset-[0_68.53%_0.21%_0.32%]" data-node-id="123:1239" data-name="Clip path group">
                        <div className="absolute contents inset-[0_68.53%_0.23%_0.39%]" data-node-id="123:1242" data-name="Group">
                          <div className="absolute contents inset-[0_68.53%_0.23%_0.39%]" data-node-id="123:1243" data-name="Clip path group">
                            <div className="absolute contents inset-[0_68.54%_0.27%_0.39%]" data-node-id="123:1246" data-name="Group">
                              <div className="absolute contents inset-[0_68.54%_0.27%_0.39%]" data-node-id="123:1247" data-name="Clip path group">
                                <div className="absolute inset-[-22%] mask-position-[172.113px_106.92px,_172.62px_106.92px,_172.113px_106.92px,_172.6px_106.92px,_172.62px_106.92px] mask-size-[240.171px_484.961px,_239.571px_484.707px,_240.171px_484.961px,_239.633px_484.902px,_239.571px_484.707px]" data-node-id="123:1250" style={{ maskImage: `url("${imgGroup39}"), url("${imgGroup40}"), url("${imgGroup41}"), url("${imgGroup42}"), url("${imgGroup43}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup44} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[0.39%_34.79%_0.74%_34.72%]" data-node-id="123:1252" data-name="Clip path group">
              <div className="absolute contents inset-[0.49%_34.8%_0.75%_34.75%]" data-node-id="123:1255" data-name="Group">
                <div className="absolute contents inset-[0.49%_34.8%_0.75%_34.75%]" data-node-id="123:1256" data-name="Clip path group">
                  <div className="absolute contents inset-[0.34%_34.79%_0.73%_34.71%]" data-node-id="123:1259" data-name="Group">
                    <div className="absolute contents inset-[0.34%_34.79%_0.73%_34.71%]" data-node-id="123:1260" data-name="Group">
                      <div className="absolute contents inset-[0.34%_34.79%_0.73%_34.71%]" data-node-id="123:1261" data-name="Clip path group">
                        <div className="absolute contents inset-[0.45%_34.79%_0.74%_34.72%]" data-node-id="123:1264" data-name="Group">
                          <div className="absolute contents inset-[0.45%_34.79%_0.74%_34.72%]" data-node-id="123:1265" data-name="Clip path group">
                            <div className="absolute contents inset-[0.49%_34.8%_0.75%_34.75%]" data-node-id="123:1268" data-name="Group">
                              <div className="absolute contents inset-[0.49%_34.8%_0.75%_34.75%]" data-node-id="123:1269" data-name="Clip path group">
                                <div className="absolute inset-[-22%] mask-position-[437.32px_108.834px,_437.524px_109.295px,_437.216px_108.584px,_437.329px_109.113px,_437.524px_109.295px] mask-size-[235.081px_480.479px,_234.825px_479.957px,_235.185px_480.801px,_235.049px_480.2px,_234.825px_479.957px]" data-node-id="123:1272" style={{ maskImage: `url("${imgGroup45}"), url("${imgGroup46}"), url("${imgGroup47}"), url("${imgGroup48}"), url("${imgGroup49}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup50} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[2.95%_36.3%_3.12%_36.33%]" data-node-id="123:1274" data-name="Clip path group">
              <div className="absolute contents inset-[3.01%_36.38%_3.15%_36.35%]" data-node-id="123:1277" data-name="Group">
                <div className="absolute contents inset-[3.01%_36.38%_3.15%_36.35%]" data-node-id="123:1278" data-name="Clip path group">
                  <div className="absolute contents inset-[2.91%_36.3%_3.12%_36.32%]" data-node-id="123:1281" data-name="Group">
                    <div className="absolute contents inset-[2.91%_36.3%_3.12%_36.32%]" data-node-id="123:1282" data-name="Group">
                      <div className="absolute contents inset-[2.91%_36.3%_3.12%_36.32%]" data-node-id="123:1283" data-name="Clip path group">
                        <div className="absolute contents inset-[3.08%_36.34%_3.14%_36.33%]" data-node-id="123:1286" data-name="Group">
                          <div className="absolute contents inset-[3.08%_36.34%_3.14%_36.33%]" data-node-id="123:1287" data-name="Clip path group">
                            <div className="absolute contents inset-[3.01%_36.38%_3.15%_36.35%]" data-node-id="123:1290" data-name="Group">
                              <div className="absolute contents inset-[3.01%_36.38%_3.15%_36.35%]" data-node-id="123:1291" data-name="Clip path group">
                                <div className="absolute contents inset-[3.01%_36.16%_3.05%_36.18%]" data-node-id="123:1294" data-name="Group">
                                  <div className="absolute contents inset-[3.01%_36.16%_3.05%_36.18%]" data-node-id="123:1295" data-name="Mask group">
                                    <div className="absolute contents inset-[3.01%_36.16%_3.05%_36.18%]" data-node-id="123:1300" data-name="Group">
                                      <div className="absolute contents inset-[3.01%_36.16%_3.05%_36.18%]" data-node-id="123:1301" data-name="Group">
                                        <div className="absolute inset-[3.01%_36.16%_3.05%_36.18%] mask-position-[1.182px_-0.254px,_1.292px_0px,_1.11px_-0.469px,_1.182px_0.363px,_1.292px_0px,_0px_0px] mask-size-[211.013px_456.463px,_210.265px_456.08px,_211.085px_456.678px,_210.676px_455.775px,_210.265px_456.08px,_213.236px_456.551px]" data-node-id="123:1302" style={{ maskImage: `url("${imgRectangle52}"), url("${imgRectangle53}"), url("${imgRectangle47}"), url("${imgRectangle54}"), url("${imgRectangle55}"), url("${imgRectangle56}")` }} data-name="Rectangle">
                                          <div className="absolute inset-0 overflow-hidden pointer-events-none">
                                            <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle57} />
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[3.77%_48.05%_95.27%_47.64%]" data-node-id="123:1303" data-name="Clip path group">
              <div className="absolute contents inset-[3.81%_48.09%_95.36%_47.69%]" data-node-id="123:1306" data-name="Group">
                <div className="absolute contents inset-[3.81%_48.09%_95.36%_47.69%]" data-node-id="123:1307" data-name="Clip path group">
                  <div className="absolute contents inset-[3.77%_48.05%_95.21%_47.64%]" data-node-id="123:1310" data-name="Group">
                    <div className="absolute contents inset-[3.77%_48.05%_95.21%_47.64%]" data-node-id="123:1311" data-name="Group">
                      <div className="absolute contents inset-[3.77%_48.05%_95.21%_47.64%]" data-node-id="123:1312" data-name="Clip path group">
                        <div className="absolute contents inset-[3.77%_48.07%_95.32%_47.67%]" data-node-id="123:1315" data-name="Group">
                          <div className="absolute contents inset-[3.77%_48.07%_95.32%_47.67%]" data-node-id="123:1316" data-name="Clip path group">
                            <div className="absolute contents inset-[3.81%_48.09%_95.36%_47.69%]" data-node-id="123:1319" data-name="Group">
                              <div className="absolute contents inset-[3.81%_48.09%_95.36%_47.69%]" data-node-id="123:1320" data-name="Clip path group">
                                <div className="absolute inset-[-22%] mask-position-[536.941px_125.219px,_537.314px_125.445px,_536.941px_125.219px,_537.126px_125.262px,_537.314px_125.447px] mask-size-[33.242px_4.67px,_32.515px_4.039px,_33.242px_4.991px,_32.868px_4.387px,_32.515px_4.039px]" data-node-id="123:1323" style={{ maskImage: `url("${imgGroup6}"), url("${imgGroup51}"), url("${imgGroup8}"), url("${imgGroup52}"), url("${imgGroup53}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup54} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[3.59%_45.93%_95.08%_53.2%]" data-node-id="123:1325" data-name="Clip path group">
              <div className="absolute contents inset-[3.62%_45.98%_95.16%_53.25%]" data-node-id="123:1328" data-name="Group">
                <div className="absolute contents inset-[3.62%_45.98%_95.16%_53.25%]" data-node-id="123:1329" data-name="Clip path group">
                  <div className="absolute contents inset-[3.59%_45.89%_95.04%_53.14%]" data-node-id="123:1332" data-name="Group">
                    <div className="absolute contents inset-[3.59%_45.89%_95.04%_53.14%]" data-node-id="123:1333" data-name="Group">
                      <div className="absolute contents inset-[3.59%_45.89%_95.04%_53.14%]" data-node-id="123:1334" data-name="Clip path group">
                        <div className="absolute contents inset-[3.61%_45.98%_95.16%_53.22%]" data-node-id="123:1337" data-name="Group">
                          <div className="absolute contents inset-[3.61%_45.98%_95.16%_53.22%]" data-node-id="123:1338" data-name="Clip path group">
                            <div className="absolute contents inset-[3.62%_45.98%_95.16%_53.25%]" data-node-id="123:1341" data-name="Group">
                              <div className="absolute contents inset-[3.62%_45.98%_95.16%_53.25%]" data-node-id="123:1342" data-name="Clip path group">
                                <div className="absolute inset-[-22%] mask-position-[579.798px_124.387px,_580.152px_124.498px,_579.324px_124.387px,_579.954px_124.465px,_580.152px_124.498px] mask-size-[6.694px_6.46px,_5.931px_5.938px,_7.479px_6.655px,_6.174px_5.982px,_5.931px_5.938px]" data-node-id="123:1345" style={{ maskImage: `url("${imgGroup55}"), url("${imgGroup56}"), url("${imgGroup57}"), url("${imgGroup58}"), url("${imgGroup59}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup60} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[13.19%_65.53%_82.67%_34.1%]" data-node-id="123:1347" data-name="Clip path group">
              <div className="absolute contents inset-[13.2%_65.56%_82.7%_34.1%]" data-node-id="123:1350" data-name="Group">
                <div className="absolute contents inset-[13.2%_65.56%_82.7%_34.1%]" data-node-id="123:1351" data-name="Clip path group">
                  <div className="absolute contents inset-[13.18%_65.51%_82.54%_34.06%]" data-node-id="123:1354" data-name="Group">
                    <div className="absolute contents inset-[13.18%_65.51%_82.54%_34.06%]" data-node-id="123:1355" data-name="Group">
                      <div className="absolute contents inset-[13.18%_65.51%_82.54%_34.06%]" data-node-id="123:1356" data-name="Clip path group">
                        <div className="absolute contents inset-[13.19%_65.54%_82.69%_34.1%]" data-node-id="123:1359" data-name="Group">
                          <div className="absolute contents inset-[13.19%_65.54%_82.69%_34.1%]" data-node-id="123:1360" data-name="Clip path group">
                            <div className="absolute contents inset-[13.2%_65.56%_82.7%_34.1%]" data-node-id="123:1363" data-name="Group">
                              <div className="absolute contents inset-[13.2%_65.56%_82.7%_34.1%]" data-node-id="123:1364" data-name="Clip path group">
                                <div className="absolute inset-[0_34.15%_0.15%_34.1%] mask-position-[0px_64.127px,_0px_64.137px,_-0.312px_64.053px,_0px_64.127px,_0px_64.137px] mask-size-[2.866px_20.101px,_2.61px_19.955px,_3.324px_20.796px,_2.795px_20.014px,_2.61px_19.955px]" data-node-id="123:1367" style={{ maskImage: `url("${imgGroup61}"), url("${imgGroup62}"), url("${imgGroup20}"), url("${imgGroup63}"), url("${imgGroup64}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup65} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[20.29%_65.53%_72.23%_34.1%]" data-node-id="123:1369" data-name="Clip path group">
              <div className="absolute contents inset-[20.36%_65.56%_72.24%_34.1%]" data-node-id="123:1372" data-name="Group">
                <div className="absolute contents inset-[20.36%_65.56%_72.24%_34.1%]" data-node-id="123:1373" data-name="Clip path group">
                  <div className="absolute contents inset-[20.2%_65.51%_72.1%_34.06%]" data-node-id="123:1376" data-name="Group">
                    <div className="absolute contents inset-[20.2%_65.51%_72.1%_34.06%]" data-node-id="123:1377" data-name="Group">
                      <div className="absolute contents inset-[20.2%_65.51%_72.1%_34.06%]" data-node-id="123:1378" data-name="Clip path group">
                        <div className="absolute contents inset-[20.35%_65.54%_72.23%_34.1%]" data-node-id="123:1381" data-name="Group">
                          <div className="absolute contents inset-[20.35%_65.54%_72.23%_34.1%]" data-node-id="123:1382" data-name="Clip path group">
                            <div className="absolute contents inset-[20.36%_65.56%_72.24%_34.1%]" data-node-id="123:1385" data-name="Group">
                              <div className="absolute contents inset-[20.36%_65.56%_72.24%_34.1%]" data-node-id="123:1386" data-name="Clip path group">
                                <div className="absolute inset-[0_34.15%_0.15%_34.1%] mask-position-[0px_98.582px,_0px_98.934px,_-0.312px_98.154px,_0px_98.893px,_0px_98.936px] mask-size-[2.866px_36.37px,_2.61px_35.987px,_3.324px_37.433px,_2.795px_36.061px,_2.61px_35.987px]" data-node-id="123:1389" style={{ maskImage: `url("${imgGroup66}"), url("${imgGroup67}"), url("${imgGroup26}"), url("${imgGroup68}"), url("${imgGroup69}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup65} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[29.34%_65.53%_63.17%_34.1%]" data-node-id="123:1391" data-name="Clip path group">
              <div className="absolute contents inset-[29.38%_65.56%_63.2%_34.1%]" data-node-id="123:1394" data-name="Group">
                <div className="absolute contents inset-[29.38%_65.56%_63.2%_34.1%]" data-node-id="123:1395" data-name="Clip path group">
                  <div className="absolute contents inset-[29.27%_65.51%_63.03%_34.06%]" data-node-id="123:1398" data-name="Group">
                    <div className="absolute contents inset-[29.27%_65.51%_63.03%_34.06%]" data-node-id="123:1399" data-name="Group">
                      <div className="absolute contents inset-[29.27%_65.51%_63.03%_34.06%]" data-node-id="123:1400" data-name="Clip path group">
                        <div className="absolute contents inset-[29.37%_65.54%_63.17%_34.1%]" data-node-id="123:1403" data-name="Group">
                          <div className="absolute contents inset-[29.37%_65.54%_63.17%_34.1%]" data-node-id="123:1404" data-name="Clip path group">
                            <div className="absolute contents inset-[29.38%_65.56%_63.2%_34.1%]" data-node-id="123:1407" data-name="Group">
                              <div className="absolute contents inset-[29.38%_65.56%_63.2%_34.1%]" data-node-id="123:1408" data-name="Clip path group">
                                <div className="absolute inset-[0_34.15%_0.15%_34.1%] mask-position-[0px_142.609px,_0px_142.762px,_-0.312px_142.242px,_0px_142.76px,_0px_142.764px] mask-size-[2.866px_36.373px,_2.61px_36.107px,_3.324px_37.433px,_2.795px_36.225px,_2.61px_36.107px]" data-node-id="123:1411" style={{ maskImage: `url("${imgGroup70}"), url("${imgGroup71}"), url("${imgGroup26}"), url("${imgGroup72}"), url("${imgGroup73}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup65} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[22.76%_34.15%_65.25%_65.48%]" data-node-id="123:1413" data-name="Clip path group">
              <div className="absolute contents inset-[22.8%_34.15%_65.3%_65.51%]" data-node-id="123:1416" data-name="Group">
                <div className="absolute contents inset-[22.8%_34.15%_65.3%_65.51%]" data-node-id="123:1417" data-name="Clip path group">
                  <div className="absolute contents inset-[22.76%_34.14%_65.25%_65.43%]" data-node-id="123:1420" data-name="Group">
                    <div className="absolute contents inset-[22.76%_34.14%_65.25%_65.43%]" data-node-id="123:1421" data-name="Group">
                      <div className="absolute contents inset-[22.76%_34.14%_65.25%_65.43%]" data-node-id="123:1422" data-name="Clip path group">
                        <div className="absolute contents inset-[22.77%_34.15%_65.29%_65.49%]" data-node-id="123:1425" data-name="Group">
                          <div className="absolute contents inset-[22.77%_34.15%_65.29%_65.49%]" data-node-id="123:1426" data-name="Clip path group">
                            <div className="absolute contents inset-[22.8%_34.15%_65.3%_65.51%]" data-node-id="123:1429" data-name="Group">
                              <div className="absolute contents inset-[22.8%_34.15%_65.3%_65.51%]" data-node-id="123:1430" data-name="Clip path group">
                                <div className="absolute inset-[0_34.15%_0.15%_34.1%] mask-position-[241.921px_110.633px,_242.181px_110.813px,_241.522px_110.633px,_242.028px_110.656px,_242.181px_110.813px] mask-size-[2.87px_58.229px,_2.61px_57.842px,_3.324px_58.229px,_2.763px_58.024px,_2.61px_57.842px]" data-node-id="123:1433" style={{ maskImage: `url("${imgGroup33}"), url("${imgGroup74}"), url("${imgGroup75}"), url("${imgGroup76}"), url("${imgGroup77}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup78} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[0_34.47%_0.21%_34.38%]" data-node-id="123:1435" data-name="Clip path group">
              <div className="absolute contents inset-[0_34.49%_0.27%_34.44%]" data-node-id="123:1438" data-name="Group">
                <div className="absolute contents inset-[0_34.49%_0.27%_34.44%]" data-node-id="123:1439" data-name="Clip path group">
                  <div className="absolute contents inset-[0_34.47%_0.21%_34.38%]" data-node-id="123:1442" data-name="Group">
                    <div className="absolute contents inset-[0_34.47%_0.21%_34.38%]" data-node-id="123:1443" data-name="Group">
                      <div className="absolute contents inset-[0_34.47%_0.21%_34.38%]" data-node-id="123:1444" data-name="Clip path group">
                        <div className="absolute contents inset-[0_34.48%_0.23%_34.44%]" data-node-id="123:1447" data-name="Group">
                          <div className="absolute contents inset-[0_34.48%_0.23%_34.44%]" data-node-id="123:1448" data-name="Clip path group">
                            <div className="absolute contents inset-[0_34.49%_0.27%_34.44%]" data-node-id="123:1451" data-name="Group">
                              <div className="absolute contents inset-[0_34.49%_0.27%_34.44%]" data-node-id="123:1452" data-name="Clip path group">
                                <div className="absolute inset-[-22%] mask-position-[434.723px_106.92px,_435.151px_106.92px,_434.723px_106.92px,_435.138px_106.92px,_435.151px_106.92px] mask-size-[240.171px_484.961px,_239.571px_484.707px,_240.171px_484.961px,_239.633px_484.902px,_239.571px_484.707px]" data-node-id="123:1455" style={{ maskImage: `url("${imgGroup39}"), url("${imgGroup79}"), url("${imgGroup41}"), url("${imgGroup80}"), url("${imgGroup81}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup82} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[0.39%_0.74%_0.74%_68.77%]" data-node-id="123:1457" data-name="Clip path group">
              <div className="absolute contents inset-[0.49%_0.76%_0.75%_68.78%]" data-node-id="123:1460" data-name="Group">
                <div className="absolute contents inset-[0.49%_0.76%_0.75%_68.78%]" data-node-id="123:1461" data-name="Clip path group">
                  <div className="absolute contents inset-[0.34%_0.73%_0.73%_68.77%]" data-node-id="123:1464" data-name="Group">
                    <div className="absolute contents inset-[0.34%_0.73%_0.73%_68.77%]" data-node-id="123:1465" data-name="Group">
                      <div className="absolute contents inset-[0.34%_0.73%_0.73%_68.77%]" data-node-id="123:1466" data-name="Clip path group">
                        <div className="absolute contents inset-[0.45%_0.74%_0.74%_68.77%]" data-node-id="123:1469" data-name="Group">
                          <div className="absolute contents inset-[0.45%_0.74%_0.74%_68.77%]" data-node-id="123:1470" data-name="Clip path group">
                            <div className="absolute contents inset-[0.49%_0.76%_0.75%_68.78%]" data-node-id="123:1473" data-name="Group">
                              <div className="absolute contents inset-[0.49%_0.76%_0.75%_68.78%]" data-node-id="123:1474" data-name="Clip path group">
                                <div className="absolute inset-[-22%] mask-position-[699.825px_108.834px,_699.906px_109.295px,_699.825px_108.584px,_699.867px_109.113px,_699.906px_109.295px] mask-size-[235.107px_480.479px,_234.822px_479.957px,_235.185px_480.801px,_235.049px_480.2px,_234.822px_479.957px]" data-node-id="123:1477" style={{ maskImage: `url("${imgGroup83}"), url("${imgGroup84}"), url("${imgGroup47}"), url("${imgGroup85}"), url("${imgGroup86}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup50} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[2.95%_2.34%_3.12%_70.36%]" data-node-id="123:1479" data-name="Clip path group">
              <div className="absolute contents inset-[3.01%_2.35%_3.15%_70.38%]" data-node-id="123:1482" data-name="Group">
                <div className="absolute contents inset-[3.01%_2.35%_3.15%_70.38%]" data-node-id="123:1483" data-name="Clip path group">
                  <div className="absolute contents inset-[2.91%_2.34%_3.12%_70.28%]" data-node-id="123:1486" data-name="Group">
                    <div className="absolute contents inset-[2.91%_2.34%_3.12%_70.28%]" data-node-id="123:1487" data-name="Group">
                      <div className="absolute contents inset-[2.91%_2.34%_3.12%_70.28%]" data-node-id="123:1488" data-name="Clip path group">
                        <div className="absolute contents inset-[3.08%_2.34%_3.14%_70.38%]" data-node-id="123:1491" data-name="Group">
                          <div className="absolute contents inset-[3.08%_2.34%_3.14%_70.38%]" data-node-id="123:1492" data-name="Clip path group">
                            <div className="absolute contents inset-[3.01%_2.35%_3.15%_70.38%]" data-node-id="123:1495" data-name="Group">
                              <div className="absolute contents inset-[3.01%_2.35%_3.15%_70.38%]" data-node-id="123:1496" data-name="Clip path group">
                                <div className="absolute contents inset-[3.01%_2.13%_3.05%_70.21%]" data-node-id="123:1499" data-name="Group">
                                  <div className="absolute contents inset-[3.01%_2.13%_3.05%_70.21%]" data-node-id="123:1500" data-name="Mask group">
                                    <div className="absolute contents inset-[3.01%_2.13%_3.05%_70.21%]" data-node-id="123:1505" data-name="Group">
                                      <div className="absolute contents inset-[3.01%_2.13%_3.05%_70.21%]" data-node-id="123:1506" data-name="Group">
                                        <div className="absolute inset-[3.01%_2.13%_3.05%_70.21%] mask-position-[1.179px_-0.254px,_1.293px_0px,_0.507px_-0.469px,_1.267px_0.363px,_1.293px_0px,_0px_0px] mask-size-[210.413px_456.463px,_210.265px_456.08px,_211.085px_456.678px,_210.325px_455.775px,_210.265px_456.08px,_213.236px_456.551px]" data-node-id="123:1507" style={{ maskImage: `url("${imgRectangle58}"), url("${imgRectangle59}"), url("${imgRectangle47}"), url("${imgRectangle60}"), url("${imgRectangle61}"), url("${imgRectangle62}")` }} data-name="Rectangle">
                                          <div className="absolute inset-0 overflow-hidden pointer-events-none">
                                            <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle63} />
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[3.77%_14.01%_95.27%_81.7%]" data-node-id="123:1508" data-name="Clip path group">
              <div className="absolute contents inset-[3.81%_14.06%_95.36%_81.72%]" data-node-id="123:1511" data-name="Group">
                <div className="absolute contents inset-[3.81%_14.06%_95.36%_81.72%]" data-node-id="123:1512" data-name="Clip path group">
                  <div className="absolute contents inset-[3.77%_13.99%_95.21%_81.7%]" data-node-id="123:1515" data-name="Group">
                    <div className="absolute contents inset-[3.77%_13.99%_95.21%_81.7%]" data-node-id="123:1516" data-name="Group">
                      <div className="absolute contents inset-[3.77%_13.99%_95.21%_81.7%]" data-node-id="123:1517" data-name="Clip path group">
                        <div className="absolute contents inset-[3.77%_14.05%_95.32%_81.72%]" data-node-id="123:1520" data-name="Group">
                          <div className="absolute contents inset-[3.77%_14.05%_95.32%_81.72%]" data-node-id="123:1521" data-name="Clip path group">
                            <div className="absolute contents inset-[3.81%_14.06%_95.36%_81.72%]" data-node-id="123:1524" data-name="Group">
                              <div className="absolute contents inset-[3.81%_14.06%_95.36%_81.72%]" data-node-id="123:1525" data-name="Clip path group">
                                <div className="absolute inset-[-22%] mask-position-[799.55px_125.219px,_799.697px_125.445px,_799.55px_125.219px,_799.664px_125.262px,_799.697px_125.447px] mask-size-[33.066px_4.67px,_32.511px_4.039px,_33.242px_4.991px,_32.667px_4.387px,_32.511px_4.039px]" data-node-id="123:1528" style={{ maskImage: `url("${imgGroup87}"), url("${imgGroup7}"), url("${imgGroup8}"), url("${imgGroup88}"), url("${imgGroup89}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup54} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[3.59%_11.94%_95.08%_87.23%]" data-node-id="123:1530" data-name="Clip path group">
              <div className="absolute contents inset-[3.62%_11.95%_95.16%_87.28%]" data-node-id="123:1533" data-name="Group">
                <div className="absolute contents inset-[3.62%_11.95%_95.16%_87.28%]" data-node-id="123:1534" data-name="Clip path group">
                  <div className="absolute contents inset-[3.59%_11.94%_95.04%_87.2%]" data-node-id="123:1537" data-name="Group">
                    <div className="absolute contents inset-[3.59%_11.94%_95.04%_87.2%]" data-node-id="123:1538" data-name="Group">
                      <div className="absolute contents inset-[3.59%_11.94%_95.04%_87.2%]" data-node-id="123:1539" data-name="Clip path group">
                        <div className="absolute contents inset-[3.61%_11.95%_95.16%_87.27%]" data-node-id="123:1542" data-name="Group">
                          <div className="absolute contents inset-[3.61%_11.95%_95.16%_87.27%]" data-node-id="123:1543" data-name="Clip path group">
                            <div className="absolute contents inset-[3.62%_11.95%_95.16%_87.28%]" data-node-id="123:1546" data-name="Group">
                              <div className="absolute contents inset-[3.62%_11.95%_95.16%_87.28%]" data-node-id="123:1547" data-name="Clip path group">
                                <div className="absolute inset-[-22%] mask-position-[842.18px_124.387px,_842.531px_124.498px,_841.934px_124.387px,_842.492px_124.465px,_842.531px_124.498px] mask-size-[6.402px_6.46px,_5.934px_5.938px,_6.648px_6.655px,_5.976px_5.982px,_5.934px_5.938px]" data-node-id="123:1550" style={{ maskImage: `url("${imgGroup90}"), url("${imgGroup91}"), url("${imgGroup14}"), url("${imgGroup92}"), url("${imgGroup93}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup60} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[13.19%_31.5%_82.67%_68.13%]" data-node-id="123:1552" data-name="Clip path group">
              <div className="absolute contents inset-[13.2%_31.53%_82.7%_68.13%]" data-node-id="123:1555" data-name="Group">
                <div className="absolute contents inset-[13.2%_31.53%_82.7%_68.13%]" data-node-id="123:1556" data-name="Clip path group">
                  <div className="absolute contents inset-[13.18%_31.45%_82.54%_68.12%]" data-node-id="123:1559" data-name="Group">
                    <div className="absolute contents inset-[13.18%_31.45%_82.54%_68.12%]" data-node-id="123:1560" data-name="Group">
                      <div className="absolute contents inset-[13.18%_31.45%_82.54%_68.12%]" data-node-id="123:1561" data-name="Clip path group">
                        <div className="absolute contents inset-[13.19%_31.51%_82.69%_68.13%]" data-node-id="123:1564" data-name="Group">
                          <div className="absolute contents inset-[13.19%_31.51%_82.69%_68.13%]" data-node-id="123:1565" data-name="Clip path group">
                            <div className="absolute contents inset-[13.2%_31.53%_82.7%_68.13%]" data-node-id="123:1568" data-name="Group">
                              <div className="absolute contents inset-[13.2%_31.53%_82.7%_68.13%]" data-node-id="123:1569" data-name="Clip path group">
                                <div className="absolute inset-[0_0.12%_0.15%_68.13%] mask-position-[0px_64.127px,_0px_64.137px,_-0.081px_64.053px,_0px_64.127px,_0px_64.137px] mask-size-[2.87px_20.101px,_2.613px_19.955px,_3.324px_20.796px,_2.756px_20.014px,_2.613px_19.955px]" data-node-id="123:1572" style={{ maskImage: `url("${imgGroup18}"), url("${imgGroup94}"), url("${imgGroup20}"), url("${imgGroup95}"), url("${imgGroup96}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup97} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[20.29%_31.5%_72.23%_68.13%]" data-node-id="123:1574" data-name="Clip path group">
              <div className="absolute contents inset-[20.36%_31.53%_72.24%_68.13%]" data-node-id="123:1577" data-name="Group">
                <div className="absolute contents inset-[20.36%_31.53%_72.24%_68.13%]" data-node-id="123:1578" data-name="Clip path group">
                  <div className="absolute contents inset-[20.2%_31.45%_72.1%_68.12%]" data-node-id="123:1581" data-name="Group">
                    <div className="absolute contents inset-[20.2%_31.45%_72.1%_68.12%]" data-node-id="123:1582" data-name="Group">
                      <div className="absolute contents inset-[20.2%_31.45%_72.1%_68.12%]" data-node-id="123:1583" data-name="Clip path group">
                        <div className="absolute contents inset-[20.35%_31.51%_72.23%_68.13%]" data-node-id="123:1586" data-name="Group">
                          <div className="absolute contents inset-[20.35%_31.51%_72.23%_68.13%]" data-node-id="123:1587" data-name="Clip path group">
                            <div className="absolute contents inset-[20.36%_31.53%_72.24%_68.13%]" data-node-id="123:1590" data-name="Group">
                              <div className="absolute contents inset-[20.36%_31.53%_72.24%_68.13%]" data-node-id="123:1591" data-name="Clip path group">
                                <div className="absolute inset-[0_0.12%_0.15%_68.13%] mask-position-[0px_98.582px,_0px_98.934px,_-0.081px_98.154px,_0px_98.893px,_0px_98.936px] mask-size-[2.87px_36.37px,_2.613px_35.987px,_3.324px_37.433px,_2.756px_36.061px,_2.613px_35.987px]" data-node-id="123:1594" style={{ maskImage: `url("${imgGroup24}"), url("${imgGroup98}"), url("${imgGroup26}"), url("${imgGroup99}"), url("${imgGroup100}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup97} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[29.34%_31.5%_63.17%_68.13%]" data-node-id="123:1596" data-name="Clip path group">
              <div className="absolute contents inset-[29.38%_31.53%_63.2%_68.13%]" data-node-id="123:1599" data-name="Group">
                <div className="absolute contents inset-[29.38%_31.53%_63.2%_68.13%]" data-node-id="123:1600" data-name="Clip path group">
                  <div className="absolute contents inset-[29.27%_31.45%_63.03%_68.12%]" data-node-id="123:1603" data-name="Group">
                    <div className="absolute contents inset-[29.27%_31.45%_63.03%_68.12%]" data-node-id="123:1604" data-name="Group">
                      <div className="absolute contents inset-[29.27%_31.45%_63.03%_68.12%]" data-node-id="123:1605" data-name="Clip path group">
                        <div className="absolute contents inset-[29.37%_31.51%_63.17%_68.13%]" data-node-id="123:1608" data-name="Group">
                          <div className="absolute contents inset-[29.37%_31.51%_63.17%_68.13%]" data-node-id="123:1609" data-name="Clip path group">
                            <div className="absolute contents inset-[29.38%_31.53%_63.2%_68.13%]" data-node-id="123:1612" data-name="Group">
                              <div className="absolute contents inset-[29.38%_31.53%_63.2%_68.13%]" data-node-id="123:1613" data-name="Clip path group">
                                <div className="absolute inset-[0_0.12%_0.15%_68.13%] mask-position-[0px_142.609px,_0px_142.762px,_-0.081px_142.242px,_0px_142.76px,_0px_142.764px] mask-size-[2.87px_36.373px,_2.613px_36.107px,_3.324px_37.433px,_2.756px_36.225px,_2.613px_36.107px]" data-node-id="123:1616" style={{ maskImage: `url("${imgGroup29}"), url("${imgGroup101}"), url("${imgGroup26}"), url("${imgGroup102}"), url("${imgGroup103}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup97} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[22.76%_0.12%_65.25%_99.51%]" data-node-id="123:1618" data-name="Clip path group">
              <div className="absolute contents inset-[22.8%_0.12%_65.3%_99.54%]" data-node-id="123:1621" data-name="Group">
                <div className="absolute contents inset-[22.8%_0.12%_65.3%_99.54%]" data-node-id="123:1622" data-name="Clip path group">
                  <div className="absolute contents inset-[22.76%_0.08%_65.25%_99.49%]" data-node-id="123:1625" data-name="Group">
                    <div className="absolute contents inset-[22.76%_0.08%_65.25%_99.49%]" data-node-id="123:1626" data-name="Group">
                      <div className="absolute contents inset-[22.76%_0.08%_65.25%_99.49%]" data-node-id="123:1627" data-name="Clip path group">
                        <div className="absolute contents inset-[22.77%_0.12%_65.29%_99.52%]" data-node-id="123:1630" data-name="Group">
                          <div className="absolute contents inset-[22.77%_0.12%_65.29%_99.52%]" data-node-id="123:1631" data-name="Clip path group">
                            <div className="absolute contents inset-[22.8%_0.12%_65.3%_99.54%]" data-node-id="123:1634" data-name="Group">
                              <div className="absolute contents inset-[22.8%_0.12%_65.3%_99.54%]" data-node-id="123:1635" data-name="Clip path group">
                                <div className="absolute inset-[0_0.12%_0.15%_68.13%] mask-position-[241.924px_110.633px,_242.181px_110.813px,_241.752px_110.633px,_241.989px_110.656px,_242.181px_110.813px] mask-size-[2.87px_58.229px,_2.613px_57.842px,_3.324px_58.229px,_2.805px_58.024px,_2.613px_57.842px]" data-node-id="123:1638" style={{ maskImage: `url("${imgGroup33}"), url("${imgGroup104}"), url("${imgGroup75}"), url("${imgGroup105}"), url("${imgGroup106}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup38} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[0_0.4%_0.21%_68.45%]" data-node-id="123:1640" data-name="Clip path group">
              <div className="absolute contents inset-[0_0.46%_0.27%_68.47%]" data-node-id="123:1643" data-name="Group">
                <div className="absolute contents inset-[0_0.46%_0.27%_68.47%]" data-node-id="123:1644" data-name="Clip path group">
                  <div className="absolute contents inset-[0_0.4%_0.21%_68.45%]" data-node-id="123:1647" data-name="Group">
                    <div className="absolute contents inset-[0_0.4%_0.21%_68.45%]" data-node-id="123:1648" data-name="Group">
                      <div className="absolute contents inset-[0_0.4%_0.21%_68.45%]" data-node-id="123:1649" data-name="Clip path group">
                        <div className="absolute contents inset-[0_0.46%_0.23%_68.46%]" data-node-id="123:1652" data-name="Group">
                          <div className="absolute contents inset-[0_0.46%_0.23%_68.46%]" data-node-id="123:1653" data-name="Clip path group">
                            <div className="absolute contents inset-[0_0.46%_0.27%_68.47%]" data-node-id="123:1656" data-name="Group">
                              <div className="absolute contents inset-[0_0.46%_0.27%_68.47%]" data-node-id="123:1657" data-name="Clip path group">
                                <div className="absolute inset-[-22%] mask-position-[697.332px_106.92px,_697.533px_106.92px,_697.332px_106.92px,_697.478px_106.92px,_697.533px_106.92px] mask-size-[240.171px_484.961px,_239.568px_484.707px,_240.171px_484.961px,_239.629px_484.902px,_239.568px_484.707px]" data-node-id="123:1660" style={{ maskImage: `url("${imgGroup39}"), url("${imgGroup107}"), url("${imgGroup41}"), url("${imgGroup108}"), url("${imgGroup109}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup82} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute h-[486px] left-[795px] overflow-clip top-[638px] w-[771px]" data-node-id="123:1662" data-name="mockups (4) 2">
            <div className="absolute contents inset-[0.39%_68.82%_0.74%_0.67%]" data-node-id="123:1663" data-name="Clip path group">
              <div className="absolute contents inset-[0.49%_68.85%_0.75%_0.7%]" data-node-id="123:1666" data-name="Group">
                <div className="absolute contents inset-[0.49%_68.85%_0.75%_0.7%]" data-node-id="123:1667" data-name="Clip path group">
                  <div className="absolute contents inset-[0.34%_68.74%_0.73%_0.65%]" data-node-id="123:1670" data-name="Group">
                    <div className="absolute contents inset-[0.34%_68.74%_0.73%_0.65%]" data-node-id="123:1671" data-name="Group">
                      <div className="absolute contents inset-[0.34%_68.74%_0.73%_0.65%]" data-node-id="123:1672" data-name="Clip path group">
                        <div className="absolute contents inset-[0.45%_68.84%_0.74%_0.7%]" data-node-id="123:1675" data-name="Group">
                          <div className="absolute contents inset-[0.45%_68.84%_0.74%_0.7%]" data-node-id="123:1676" data-name="Clip path group">
                            <div className="absolute contents inset-[0.49%_68.85%_0.75%_0.7%]" data-node-id="123:1679" data-name="Group">
                              <div className="absolute contents inset-[0.49%_68.85%_0.75%_0.7%]" data-node-id="123:1680" data-name="Clip path group">
                                <div className="absolute inset-[-22%] mask-position-[174.791px_108.834px,_174.993px_109.295px,_174.606px_108.584px,_174.989px_109.113px,_174.993px_109.295px] mask-size-[235.231px_480.479px,_234.825px_479.957px,_236.016px_480.801px,_234.851px_480.2px,_234.825px_479.957px]" data-node-id="123:1683" style={{ maskImage: `url("${imgGroup}"), url("${imgGroup1}"), url("${imgGroup2}"), url("${imgGroup3}"), url("${imgGroup4}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup5} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[2.95%_70.36%_3.12%_2.28%]" data-node-id="123:1685" data-name="Clip path group">
              <div className="absolute contents inset-[3.01%_70.43%_3.15%_2.3%]" data-node-id="123:1688" data-name="Group">
                <div className="absolute contents inset-[3.01%_70.43%_3.15%_2.3%]" data-node-id="123:1689" data-name="Clip path group">
                  <div className="absolute contents inset-[2.91%_70.36%_3.12%_2.26%]" data-node-id="123:1692" data-name="Group">
                    <div className="absolute contents inset-[2.91%_70.36%_3.12%_2.26%]" data-node-id="123:1693" data-name="Group">
                      <div className="absolute contents inset-[2.91%_70.36%_3.12%_2.26%]" data-node-id="123:1694" data-name="Clip path group">
                        <div className="absolute contents inset-[3.08%_70.39%_3.14%_2.28%]" data-node-id="123:1697" data-name="Group">
                          <div className="absolute contents inset-[3.08%_70.39%_3.14%_2.28%]" data-node-id="123:1698" data-name="Clip path group">
                            <div className="absolute contents inset-[3.01%_70.43%_3.15%_2.3%]" data-node-id="123:1701" data-name="Group">
                              <div className="absolute contents inset-[3.01%_70.43%_3.15%_2.3%]" data-node-id="123:1702" data-name="Clip path group">
                                <div className="absolute contents inset-[3.01%_70.21%_3.05%_2.13%]" data-node-id="123:1705" data-name="Group">
                                  <div className="absolute contents inset-[3.01%_70.21%_3.05%_2.13%]" data-node-id="123:1706" data-name="Mask group">
                                    <div className="absolute contents inset-[3.01%_70.21%_3.05%_2.13%]" data-node-id="123:1711" data-name="Group">
                                      <div className="absolute contents inset-[3.01%_70.21%_3.05%_2.13%]" data-node-id="123:1712" data-name="Group">
                                        <div className="absolute inset-[3.01%_70.21%_3.05%_2.13%] mask-position-[1.18px_-0.254px,_1.293px_0px,_1.03px_-0.469px,_1.18px_0.363px,_1.293px_0px,_0px_0px] mask-size-[210.936px_456.463px,_210.262px_456.08px,_211.085px_456.678px,_210.669px_455.775px,_210.262px_456.08px,_213.236px_456.551px]" data-node-id="123:1713" style={{ maskImage: `url("${imgRectangle45}"), url("${imgRectangle46}"), url("${imgRectangle47}"), url("${imgRectangle48}"), url("${imgRectangle49}"), url("${imgRectangle50}")` }} data-name="Rectangle">
                                          <div className="absolute inset-0 overflow-hidden pointer-events-none">
                                            <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle64} />
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[3.77%_82.11%_95.27%_13.58%]" data-node-id="123:1714" data-name="Clip path group">
              <div className="absolute contents inset-[3.81%_82.14%_95.36%_13.64%]" data-node-id="123:1717" data-name="Group">
                <div className="absolute contents inset-[3.81%_82.14%_95.36%_13.64%]" data-node-id="123:1718" data-name="Clip path group">
                  <div className="absolute contents inset-[3.77%_82.11%_95.21%_13.58%]" data-node-id="123:1721" data-name="Group">
                    <div className="absolute contents inset-[3.77%_82.11%_95.21%_13.58%]" data-node-id="123:1722" data-name="Group">
                      <div className="absolute contents inset-[3.77%_82.11%_95.21%_13.58%]" data-node-id="123:1723" data-name="Clip path group">
                        <div className="absolute contents inset-[3.77%_82.12%_95.32%_13.61%]" data-node-id="123:1726" data-name="Group">
                          <div className="absolute contents inset-[3.77%_82.12%_95.32%_13.61%]" data-node-id="123:1727" data-name="Clip path group">
                            <div className="absolute contents inset-[3.81%_82.14%_95.36%_13.64%]" data-node-id="123:1730" data-name="Group">
                              <div className="absolute contents inset-[3.81%_82.14%_95.36%_13.64%]" data-node-id="123:1731" data-name="Clip path group">
                                <div className="absolute inset-[-22%] mask-position-[274.331px_125.219px,_274.786px_125.445px,_274.331px_125.219px,_274.588px_125.262px,_274.786px_125.447px] mask-size-[33.242px_4.67px,_32.511px_4.039px,_33.242px_4.991px,_32.868px_4.387px,_32.511px_4.039px]" data-node-id="123:1734" style={{ maskImage: `url("${imgGroup6}"), url("${imgGroup7}"), url("${imgGroup8}"), url("${imgGroup9}"), url("${imgGroup10}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup11} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[3.59%_79.98%_95.08%_19.19%]" data-node-id="123:1736" data-name="Clip path group">
              <div className="absolute contents inset-[3.62%_80.03%_95.16%_19.2%]" data-node-id="123:1739" data-name="Group">
                <div className="absolute contents inset-[3.62%_80.03%_95.16%_19.2%]" data-node-id="123:1740" data-name="Clip path group">
                  <div className="absolute contents inset-[3.59%_79.95%_95.04%_19.19%]" data-node-id="123:1743" data-name="Group">
                    <div className="absolute contents inset-[3.59%_79.95%_95.04%_19.19%]" data-node-id="123:1744" data-name="Group">
                      <div className="absolute contents inset-[3.59%_79.95%_95.04%_19.19%]" data-node-id="123:1745" data-name="Clip path group">
                        <div className="absolute contents inset-[3.61%_80.03%_95.16%_19.2%]" data-node-id="123:1748" data-name="Group">
                          <div className="absolute contents inset-[3.61%_80.03%_95.16%_19.2%]" data-node-id="123:1749" data-name="Clip path group">
                            <div className="absolute contents inset-[3.62%_80.03%_95.16%_19.2%]" data-node-id="123:1752" data-name="Group">
                              <div className="absolute contents inset-[3.62%_80.03%_95.16%_19.2%]" data-node-id="123:1753" data-name="Clip path group">
                                <div className="absolute inset-[-22%] mask-position-[317.546px_124.387px,_317.62px_124.498px,_317.546px_124.387px,_317.614px_124.465px,_317.62px_124.498px] mask-size-[6.415px_6.46px,_5.934px_5.938px,_6.648px_6.655px,_5.976px_5.982px,_5.934px_5.938px]" data-node-id="123:1756" style={{ maskImage: `url("${imgGroup12}"), url("${imgGroup13}"), url("${imgGroup14}"), url("${imgGroup15}"), url("${imgGroup16}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup17} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[13.19%_99.58%_82.67%_0.05%]" data-node-id="123:1758" data-name="Clip path group">
              <div className="absolute contents inset-[13.2%_99.61%_82.7%_0.05%]" data-node-id="123:1761" data-name="Group">
                <div className="absolute contents inset-[13.2%_99.61%_82.7%_0.05%]" data-node-id="123:1762" data-name="Clip path group">
                  <div className="absolute contents inset-[13.18%_99.57%_82.54%_0]" data-node-id="123:1765" data-name="Group">
                    <div className="absolute contents inset-[13.18%_99.57%_82.54%_0]" data-node-id="123:1766" data-name="Group">
                      <div className="absolute contents inset-[13.18%_99.57%_82.54%_0]" data-node-id="123:1767" data-name="Clip path group">
                        <div className="absolute contents inset-[13.19%_99.59%_82.69%_0.05%]" data-node-id="123:1770" data-name="Group">
                          <div className="absolute contents inset-[13.19%_99.59%_82.69%_0.05%]" data-node-id="123:1771" data-name="Clip path group">
                            <div className="absolute contents inset-[13.2%_99.61%_82.7%_0.05%]" data-node-id="123:1774" data-name="Group">
                              <div className="absolute contents inset-[13.2%_99.61%_82.7%_0.05%]" data-node-id="123:1775" data-name="Clip path group">
                                <div className="absolute inset-[0_68.2%_0.15%_0.05%] mask-position-[0px_64.127px,_0px_64.137px,_-0.39px_64.053px,_0px_64.127px,_0px_64.137px] mask-size-[2.87px_20.101px,_2.61px_19.955px,_3.324px_20.796px,_2.789px_20.014px,_2.61px_19.955px]" data-node-id="123:1778" style={{ maskImage: `url("${imgGroup18}"), url("${imgGroup19}"), url("${imgGroup20}"), url("${imgGroup21}"), url("${imgGroup22}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup23} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[20.29%_99.58%_72.23%_0.05%]" data-node-id="123:1780" data-name="Clip path group">
              <div className="absolute contents inset-[20.36%_99.61%_72.24%_0.05%]" data-node-id="123:1783" data-name="Group">
                <div className="absolute contents inset-[20.36%_99.61%_72.24%_0.05%]" data-node-id="123:1784" data-name="Clip path group">
                  <div className="absolute contents inset-[20.2%_99.57%_72.1%_0]" data-node-id="123:1787" data-name="Group">
                    <div className="absolute contents inset-[20.2%_99.57%_72.1%_0]" data-node-id="123:1788" data-name="Group">
                      <div className="absolute contents inset-[20.2%_99.57%_72.1%_0]" data-node-id="123:1789" data-name="Clip path group">
                        <div className="absolute contents inset-[20.35%_99.59%_72.23%_0.05%]" data-node-id="123:1792" data-name="Group">
                          <div className="absolute contents inset-[20.35%_99.59%_72.23%_0.05%]" data-node-id="123:1793" data-name="Clip path group">
                            <div className="absolute contents inset-[20.36%_99.61%_72.24%_0.05%]" data-node-id="123:1796" data-name="Group">
                              <div className="absolute contents inset-[20.36%_99.61%_72.24%_0.05%]" data-node-id="123:1797" data-name="Clip path group">
                                <div className="absolute inset-[0_68.2%_0.15%_0.05%] mask-position-[0px_98.582px,_0px_98.934px,_-0.39px_98.154px,_0px_98.893px,_0px_98.936px] mask-size-[2.87px_36.37px,_2.61px_35.987px,_3.324px_37.433px,_2.789px_36.061px,_2.61px_35.987px]" data-node-id="123:1800" style={{ maskImage: `url("${imgGroup24}"), url("${imgGroup25}"), url("${imgGroup26}"), url("${imgGroup27}"), url("${imgGroup28}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup23} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[29.34%_99.58%_63.17%_0.05%]" data-node-id="123:1802" data-name="Clip path group">
              <div className="absolute contents inset-[29.38%_99.61%_63.2%_0.05%]" data-node-id="123:1805" data-name="Group">
                <div className="absolute contents inset-[29.38%_99.61%_63.2%_0.05%]" data-node-id="123:1806" data-name="Clip path group">
                  <div className="absolute contents inset-[29.27%_99.57%_63.03%_0]" data-node-id="123:1809" data-name="Group">
                    <div className="absolute contents inset-[29.27%_99.57%_63.03%_0]" data-node-id="123:1810" data-name="Group">
                      <div className="absolute contents inset-[29.27%_99.57%_63.03%_0]" data-node-id="123:1811" data-name="Clip path group">
                        <div className="absolute contents inset-[29.37%_99.59%_63.17%_0.05%]" data-node-id="123:1814" data-name="Group">
                          <div className="absolute contents inset-[29.37%_99.59%_63.17%_0.05%]" data-node-id="123:1815" data-name="Clip path group">
                            <div className="absolute contents inset-[29.38%_99.61%_63.2%_0.05%]" data-node-id="123:1818" data-name="Group">
                              <div className="absolute contents inset-[29.38%_99.61%_63.2%_0.05%]" data-node-id="123:1819" data-name="Clip path group">
                                <div className="absolute inset-[0_68.2%_0.15%_0.05%] mask-position-[0px_142.609px,_0px_142.762px,_-0.39px_142.242px,_0px_142.76px,_0px_142.764px] mask-size-[2.87px_36.373px,_2.61px_36.107px,_3.324px_37.433px,_2.789px_36.225px,_2.61px_36.107px]" data-node-id="123:1822" style={{ maskImage: `url("${imgGroup29}"), url("${imgGroup30}"), url("${imgGroup26}"), url("${imgGroup31}"), url("${imgGroup32}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup23} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[22.76%_68.2%_65.25%_31.43%]" data-node-id="123:1824" data-name="Clip path group">
              <div className="absolute contents inset-[22.8%_68.2%_65.3%_31.46%]" data-node-id="123:1827" data-name="Group">
                <div className="absolute contents inset-[22.8%_68.2%_65.3%_31.46%]" data-node-id="123:1828" data-name="Clip path group">
                  <div className="absolute contents inset-[22.76%_68.09%_65.25%_31.37%]" data-node-id="123:1831" data-name="Group">
                    <div className="absolute contents inset-[22.76%_68.09%_65.25%_31.37%]" data-node-id="123:1832" data-name="Group">
                      <div className="absolute contents inset-[22.76%_68.09%_65.25%_31.37%]" data-node-id="123:1833" data-name="Clip path group">
                        <div className="absolute contents inset-[22.77%_68.2%_65.29%_31.44%]" data-node-id="123:1836" data-name="Group">
                          <div className="absolute contents inset-[22.77%_68.2%_65.29%_31.44%]" data-node-id="123:1837" data-name="Clip path group">
                            <div className="absolute contents inset-[22.8%_68.2%_65.3%_31.46%]" data-node-id="123:1840" data-name="Group">
                              <div className="absolute contents inset-[22.8%_68.2%_65.3%_31.46%]" data-node-id="123:1841" data-name="Clip path group">
                                <div className="absolute inset-[0_68.2%_0.15%_0.05%] mask-position-[241.924px_110.633px,_242.181px_110.813px,_241.444px_110.633px,_242.022px_110.656px,_242.181px_110.813px] mask-size-[2.87px_58.229px,_2.613px_57.842px,_4.155px_58.229px,_2.772px_58.024px,_2.613px_57.842px]" data-node-id="123:1844" style={{ maskImage: `url("${imgGroup33}"), url("${imgGroup34}"), url("${imgGroup35}"), url("${imgGroup36}"), url("${imgGroup37}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup38} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[0_68.53%_0.21%_0.32%]" data-node-id="123:1846" data-name="Clip path group">
              <div className="absolute contents inset-[0_68.54%_0.27%_0.39%]" data-node-id="123:1849" data-name="Group">
                <div className="absolute contents inset-[0_68.54%_0.27%_0.39%]" data-node-id="123:1850" data-name="Clip path group">
                  <div className="absolute contents inset-[0_68.53%_0.21%_0.32%]" data-node-id="123:1853" data-name="Group">
                    <div className="absolute contents inset-[0_68.53%_0.21%_0.32%]" data-node-id="123:1854" data-name="Group">
                      <div className="absolute contents inset-[0_68.53%_0.21%_0.32%]" data-node-id="123:1855" data-name="Clip path group">
                        <div className="absolute contents inset-[0_68.53%_0.23%_0.39%]" data-node-id="123:1858" data-name="Group">
                          <div className="absolute contents inset-[0_68.53%_0.23%_0.39%]" data-node-id="123:1859" data-name="Clip path group">
                            <div className="absolute contents inset-[0_68.54%_0.27%_0.39%]" data-node-id="123:1862" data-name="Group">
                              <div className="absolute contents inset-[0_68.54%_0.27%_0.39%]" data-node-id="123:1863" data-name="Clip path group">
                                <div className="absolute inset-[-22%] mask-position-[172.113px_106.92px,_172.62px_106.92px,_172.113px_106.92px,_172.6px_106.92px,_172.62px_106.92px] mask-size-[240.171px_484.961px,_239.571px_484.707px,_240.171px_484.961px,_239.633px_484.902px,_239.571px_484.707px]" data-node-id="123:1866" style={{ maskImage: `url("${imgGroup39}"), url("${imgGroup40}"), url("${imgGroup41}"), url("${imgGroup42}"), url("${imgGroup43}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup44} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[0.39%_34.79%_0.74%_34.72%]" data-node-id="123:1868" data-name="Clip path group">
              <div className="absolute contents inset-[0.49%_34.8%_0.75%_34.75%]" data-node-id="123:1871" data-name="Group">
                <div className="absolute contents inset-[0.49%_34.8%_0.75%_34.75%]" data-node-id="123:1872" data-name="Clip path group">
                  <div className="absolute contents inset-[0.34%_34.79%_0.73%_34.71%]" data-node-id="123:1875" data-name="Group">
                    <div className="absolute contents inset-[0.34%_34.79%_0.73%_34.71%]" data-node-id="123:1876" data-name="Group">
                      <div className="absolute contents inset-[0.34%_34.79%_0.73%_34.71%]" data-node-id="123:1877" data-name="Clip path group">
                        <div className="absolute contents inset-[0.45%_34.79%_0.74%_34.72%]" data-node-id="123:1880" data-name="Group">
                          <div className="absolute contents inset-[0.45%_34.79%_0.74%_34.72%]" data-node-id="123:1881" data-name="Clip path group">
                            <div className="absolute contents inset-[0.49%_34.8%_0.75%_34.75%]" data-node-id="123:1884" data-name="Group">
                              <div className="absolute contents inset-[0.49%_34.8%_0.75%_34.75%]" data-node-id="123:1885" data-name="Clip path group">
                                <div className="absolute inset-[-22%] mask-position-[437.32px_108.834px,_437.524px_109.295px,_437.216px_108.584px,_437.329px_109.113px,_437.524px_109.295px] mask-size-[235.081px_480.479px,_234.825px_479.957px,_235.185px_480.801px,_235.049px_480.2px,_234.825px_479.957px]" data-node-id="123:1888" style={{ maskImage: `url("${imgGroup45}"), url("${imgGroup46}"), url("${imgGroup47}"), url("${imgGroup48}"), url("${imgGroup49}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup50} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[2.95%_36.3%_3.12%_36.33%]" data-node-id="123:1890" data-name="Clip path group">
              <div className="absolute contents inset-[3.01%_36.38%_3.15%_36.35%]" data-node-id="123:1893" data-name="Group">
                <div className="absolute contents inset-[3.01%_36.38%_3.15%_36.35%]" data-node-id="123:1894" data-name="Clip path group">
                  <div className="absolute contents inset-[2.91%_36.3%_3.12%_36.32%]" data-node-id="123:1897" data-name="Group">
                    <div className="absolute contents inset-[2.91%_36.3%_3.12%_36.32%]" data-node-id="123:1898" data-name="Group">
                      <div className="absolute contents inset-[2.91%_36.3%_3.12%_36.32%]" data-node-id="123:1899" data-name="Clip path group">
                        <div className="absolute contents inset-[3.08%_36.34%_3.14%_36.33%]" data-node-id="123:1902" data-name="Group">
                          <div className="absolute contents inset-[3.08%_36.34%_3.14%_36.33%]" data-node-id="123:1903" data-name="Clip path group">
                            <div className="absolute contents inset-[3.01%_36.38%_3.15%_36.35%]" data-node-id="123:1906" data-name="Group">
                              <div className="absolute contents inset-[3.01%_36.38%_3.15%_36.35%]" data-node-id="123:1907" data-name="Clip path group">
                                <div className="absolute contents inset-[3.01%_36.16%_3.05%_36.18%]" data-node-id="123:1910" data-name="Group">
                                  <div className="absolute contents inset-[3.01%_36.16%_3.05%_36.18%]" data-node-id="123:1911" data-name="Mask group">
                                    <div className="absolute contents inset-[3.01%_36.16%_3.05%_36.18%]" data-node-id="123:1916" data-name="Group">
                                      <div className="absolute contents inset-[3.01%_36.16%_3.05%_36.18%]" data-node-id="123:1917" data-name="Group">
                                        <div className="absolute inset-[3.01%_36.16%_3.05%_36.18%] mask-position-[1.182px_-0.254px,_1.292px_0px,_1.11px_-0.469px,_1.182px_0.363px,_1.292px_0px,_0px_0px] mask-size-[211.013px_456.463px,_210.265px_456.08px,_211.085px_456.678px,_210.676px_455.775px,_210.265px_456.08px,_213.236px_456.551px]" data-node-id="123:1918" style={{ maskImage: `url("${imgRectangle52}"), url("${imgRectangle53}"), url("${imgRectangle47}"), url("${imgRectangle54}"), url("${imgRectangle55}"), url("${imgRectangle56}")` }} data-name="Rectangle">
                                          <div className="absolute inset-0 overflow-hidden pointer-events-none">
                                            <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle65} />
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[3.77%_48.05%_95.27%_47.64%]" data-node-id="123:1919" data-name="Clip path group">
              <div className="absolute contents inset-[3.81%_48.09%_95.36%_47.69%]" data-node-id="123:1922" data-name="Group">
                <div className="absolute contents inset-[3.81%_48.09%_95.36%_47.69%]" data-node-id="123:1923" data-name="Clip path group">
                  <div className="absolute contents inset-[3.77%_48.05%_95.21%_47.64%]" data-node-id="123:1926" data-name="Group">
                    <div className="absolute contents inset-[3.77%_48.05%_95.21%_47.64%]" data-node-id="123:1927" data-name="Group">
                      <div className="absolute contents inset-[3.77%_48.05%_95.21%_47.64%]" data-node-id="123:1928" data-name="Clip path group">
                        <div className="absolute contents inset-[3.77%_48.07%_95.32%_47.67%]" data-node-id="123:1931" data-name="Group">
                          <div className="absolute contents inset-[3.77%_48.07%_95.32%_47.67%]" data-node-id="123:1932" data-name="Clip path group">
                            <div className="absolute contents inset-[3.81%_48.09%_95.36%_47.69%]" data-node-id="123:1935" data-name="Group">
                              <div className="absolute contents inset-[3.81%_48.09%_95.36%_47.69%]" data-node-id="123:1936" data-name="Clip path group">
                                <div className="absolute inset-[-22%] mask-position-[536.941px_125.219px,_537.314px_125.445px,_536.941px_125.219px,_537.126px_125.262px,_537.314px_125.447px] mask-size-[33.242px_4.67px,_32.515px_4.039px,_33.242px_4.991px,_32.868px_4.387px,_32.515px_4.039px]" data-node-id="123:1939" style={{ maskImage: `url("${imgGroup6}"), url("${imgGroup51}"), url("${imgGroup8}"), url("${imgGroup52}"), url("${imgGroup53}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup54} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[3.59%_45.93%_95.08%_53.2%]" data-node-id="123:1941" data-name="Clip path group">
              <div className="absolute contents inset-[3.62%_45.98%_95.16%_53.25%]" data-node-id="123:1944" data-name="Group">
                <div className="absolute contents inset-[3.62%_45.98%_95.16%_53.25%]" data-node-id="123:1945" data-name="Clip path group">
                  <div className="absolute contents inset-[3.59%_45.89%_95.04%_53.14%]" data-node-id="123:1948" data-name="Group">
                    <div className="absolute contents inset-[3.59%_45.89%_95.04%_53.14%]" data-node-id="123:1949" data-name="Group">
                      <div className="absolute contents inset-[3.59%_45.89%_95.04%_53.14%]" data-node-id="123:1950" data-name="Clip path group">
                        <div className="absolute contents inset-[3.61%_45.98%_95.16%_53.22%]" data-node-id="123:1953" data-name="Group">
                          <div className="absolute contents inset-[3.61%_45.98%_95.16%_53.22%]" data-node-id="123:1954" data-name="Clip path group">
                            <div className="absolute contents inset-[3.62%_45.98%_95.16%_53.25%]" data-node-id="123:1957" data-name="Group">
                              <div className="absolute contents inset-[3.62%_45.98%_95.16%_53.25%]" data-node-id="123:1958" data-name="Clip path group">
                                <div className="absolute inset-[-22%] mask-position-[579.798px_124.387px,_580.152px_124.498px,_579.324px_124.387px,_579.954px_124.465px,_580.152px_124.498px] mask-size-[6.694px_6.46px,_5.931px_5.938px,_7.479px_6.655px,_6.174px_5.982px,_5.931px_5.938px]" data-node-id="123:1961" style={{ maskImage: `url("${imgGroup55}"), url("${imgGroup56}"), url("${imgGroup57}"), url("${imgGroup58}"), url("${imgGroup59}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup60} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[13.19%_65.53%_82.67%_34.1%]" data-node-id="123:1963" data-name="Clip path group">
              <div className="absolute contents inset-[13.2%_65.56%_82.7%_34.1%]" data-node-id="123:1966" data-name="Group">
                <div className="absolute contents inset-[13.2%_65.56%_82.7%_34.1%]" data-node-id="123:1967" data-name="Clip path group">
                  <div className="absolute contents inset-[13.18%_65.51%_82.54%_34.06%]" data-node-id="123:1970" data-name="Group">
                    <div className="absolute contents inset-[13.18%_65.51%_82.54%_34.06%]" data-node-id="123:1971" data-name="Group">
                      <div className="absolute contents inset-[13.18%_65.51%_82.54%_34.06%]" data-node-id="123:1972" data-name="Clip path group">
                        <div className="absolute contents inset-[13.19%_65.54%_82.69%_34.1%]" data-node-id="123:1975" data-name="Group">
                          <div className="absolute contents inset-[13.19%_65.54%_82.69%_34.1%]" data-node-id="123:1976" data-name="Clip path group">
                            <div className="absolute contents inset-[13.2%_65.56%_82.7%_34.1%]" data-node-id="123:1979" data-name="Group">
                              <div className="absolute contents inset-[13.2%_65.56%_82.7%_34.1%]" data-node-id="123:1980" data-name="Clip path group">
                                <div className="absolute inset-[0_34.15%_0.15%_34.1%] mask-position-[0px_64.127px,_0px_64.137px,_-0.312px_64.053px,_0px_64.127px,_0px_64.137px] mask-size-[2.866px_20.101px,_2.61px_19.955px,_3.324px_20.796px,_2.795px_20.014px,_2.61px_19.955px]" data-node-id="123:1983" style={{ maskImage: `url("${imgGroup61}"), url("${imgGroup62}"), url("${imgGroup20}"), url("${imgGroup63}"), url("${imgGroup64}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup65} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[20.29%_65.53%_72.23%_34.1%]" data-node-id="123:1985" data-name="Clip path group">
              <div className="absolute contents inset-[20.36%_65.56%_72.24%_34.1%]" data-node-id="123:1988" data-name="Group">
                <div className="absolute contents inset-[20.36%_65.56%_72.24%_34.1%]" data-node-id="123:1989" data-name="Clip path group">
                  <div className="absolute contents inset-[20.2%_65.51%_72.1%_34.06%]" data-node-id="123:1992" data-name="Group">
                    <div className="absolute contents inset-[20.2%_65.51%_72.1%_34.06%]" data-node-id="123:1993" data-name="Group">
                      <div className="absolute contents inset-[20.2%_65.51%_72.1%_34.06%]" data-node-id="123:1994" data-name="Clip path group">
                        <div className="absolute contents inset-[20.35%_65.54%_72.23%_34.1%]" data-node-id="123:1997" data-name="Group">
                          <div className="absolute contents inset-[20.35%_65.54%_72.23%_34.1%]" data-node-id="123:1998" data-name="Clip path group">
                            <div className="absolute contents inset-[20.36%_65.56%_72.24%_34.1%]" data-node-id="123:2001" data-name="Group">
                              <div className="absolute contents inset-[20.36%_65.56%_72.24%_34.1%]" data-node-id="123:2002" data-name="Clip path group">
                                <div className="absolute inset-[0_34.15%_0.15%_34.1%] mask-position-[0px_98.582px,_0px_98.934px,_-0.312px_98.154px,_0px_98.893px,_0px_98.936px] mask-size-[2.866px_36.37px,_2.61px_35.987px,_3.324px_37.433px,_2.795px_36.061px,_2.61px_35.987px]" data-node-id="123:2005" style={{ maskImage: `url("${imgGroup66}"), url("${imgGroup67}"), url("${imgGroup26}"), url("${imgGroup68}"), url("${imgGroup69}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup65} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[29.34%_65.53%_63.17%_34.1%]" data-node-id="123:2007" data-name="Clip path group">
              <div className="absolute contents inset-[29.38%_65.56%_63.2%_34.1%]" data-node-id="123:2010" data-name="Group">
                <div className="absolute contents inset-[29.38%_65.56%_63.2%_34.1%]" data-node-id="123:2011" data-name="Clip path group">
                  <div className="absolute contents inset-[29.27%_65.51%_63.03%_34.06%]" data-node-id="123:2014" data-name="Group">
                    <div className="absolute contents inset-[29.27%_65.51%_63.03%_34.06%]" data-node-id="123:2015" data-name="Group">
                      <div className="absolute contents inset-[29.27%_65.51%_63.03%_34.06%]" data-node-id="123:2016" data-name="Clip path group">
                        <div className="absolute contents inset-[29.37%_65.54%_63.17%_34.1%]" data-node-id="123:2019" data-name="Group">
                          <div className="absolute contents inset-[29.37%_65.54%_63.17%_34.1%]" data-node-id="123:2020" data-name="Clip path group">
                            <div className="absolute contents inset-[29.38%_65.56%_63.2%_34.1%]" data-node-id="123:2023" data-name="Group">
                              <div className="absolute contents inset-[29.38%_65.56%_63.2%_34.1%]" data-node-id="123:2024" data-name="Clip path group">
                                <div className="absolute inset-[0_34.15%_0.15%_34.1%] mask-position-[0px_142.609px,_0px_142.762px,_-0.312px_142.242px,_0px_142.76px,_0px_142.764px] mask-size-[2.866px_36.373px,_2.61px_36.107px,_3.324px_37.433px,_2.795px_36.225px,_2.61px_36.107px]" data-node-id="123:2027" style={{ maskImage: `url("${imgGroup70}"), url("${imgGroup71}"), url("${imgGroup26}"), url("${imgGroup72}"), url("${imgGroup73}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup65} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[22.76%_34.15%_65.25%_65.48%]" data-node-id="123:2029" data-name="Clip path group">
              <div className="absolute contents inset-[22.8%_34.15%_65.3%_65.51%]" data-node-id="123:2032" data-name="Group">
                <div className="absolute contents inset-[22.8%_34.15%_65.3%_65.51%]" data-node-id="123:2033" data-name="Clip path group">
                  <div className="absolute contents inset-[22.76%_34.14%_65.25%_65.43%]" data-node-id="123:2036" data-name="Group">
                    <div className="absolute contents inset-[22.76%_34.14%_65.25%_65.43%]" data-node-id="123:2037" data-name="Group">
                      <div className="absolute contents inset-[22.76%_34.14%_65.25%_65.43%]" data-node-id="123:2038" data-name="Clip path group">
                        <div className="absolute contents inset-[22.77%_34.15%_65.29%_65.49%]" data-node-id="123:2041" data-name="Group">
                          <div className="absolute contents inset-[22.77%_34.15%_65.29%_65.49%]" data-node-id="123:2042" data-name="Clip path group">
                            <div className="absolute contents inset-[22.8%_34.15%_65.3%_65.51%]" data-node-id="123:2045" data-name="Group">
                              <div className="absolute contents inset-[22.8%_34.15%_65.3%_65.51%]" data-node-id="123:2046" data-name="Clip path group">
                                <div className="absolute inset-[0_34.15%_0.15%_34.1%] mask-position-[241.921px_110.633px,_242.181px_110.813px,_241.522px_110.633px,_242.028px_110.656px,_242.181px_110.813px] mask-size-[2.87px_58.229px,_2.61px_57.842px,_3.324px_58.229px,_2.763px_58.024px,_2.61px_57.842px]" data-node-id="123:2049" style={{ maskImage: `url("${imgGroup33}"), url("${imgGroup74}"), url("${imgGroup75}"), url("${imgGroup76}"), url("${imgGroup77}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup78} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[0_34.47%_0.21%_34.38%]" data-node-id="123:2051" data-name="Clip path group">
              <div className="absolute contents inset-[0_34.49%_0.27%_34.44%]" data-node-id="123:2054" data-name="Group">
                <div className="absolute contents inset-[0_34.49%_0.27%_34.44%]" data-node-id="123:2055" data-name="Clip path group">
                  <div className="absolute contents inset-[0_34.47%_0.21%_34.38%]" data-node-id="123:2058" data-name="Group">
                    <div className="absolute contents inset-[0_34.47%_0.21%_34.38%]" data-node-id="123:2059" data-name="Group">
                      <div className="absolute contents inset-[0_34.47%_0.21%_34.38%]" data-node-id="123:2060" data-name="Clip path group">
                        <div className="absolute contents inset-[0_34.48%_0.23%_34.44%]" data-node-id="123:2063" data-name="Group">
                          <div className="absolute contents inset-[0_34.48%_0.23%_34.44%]" data-node-id="123:2064" data-name="Clip path group">
                            <div className="absolute contents inset-[0_34.49%_0.27%_34.44%]" data-node-id="123:2067" data-name="Group">
                              <div className="absolute contents inset-[0_34.49%_0.27%_34.44%]" data-node-id="123:2068" data-name="Clip path group">
                                <div className="absolute inset-[-22%] mask-position-[434.723px_106.92px,_435.151px_106.92px,_434.723px_106.92px,_435.138px_106.92px,_435.151px_106.92px] mask-size-[240.171px_484.961px,_239.571px_484.707px,_240.171px_484.961px,_239.633px_484.902px,_239.571px_484.707px]" data-node-id="123:2071" style={{ maskImage: `url("${imgGroup39}"), url("${imgGroup79}"), url("${imgGroup41}"), url("${imgGroup80}"), url("${imgGroup81}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup82} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[0.39%_0.74%_0.74%_68.77%]" data-node-id="123:2073" data-name="Clip path group">
              <div className="absolute contents inset-[0.49%_0.76%_0.75%_68.78%]" data-node-id="123:2076" data-name="Group">
                <div className="absolute contents inset-[0.49%_0.76%_0.75%_68.78%]" data-node-id="123:2077" data-name="Clip path group">
                  <div className="absolute contents inset-[0.34%_0.73%_0.73%_68.77%]" data-node-id="123:2080" data-name="Group">
                    <div className="absolute contents inset-[0.34%_0.73%_0.73%_68.77%]" data-node-id="123:2081" data-name="Group">
                      <div className="absolute contents inset-[0.34%_0.73%_0.73%_68.77%]" data-node-id="123:2082" data-name="Clip path group">
                        <div className="absolute contents inset-[0.45%_0.74%_0.74%_68.77%]" data-node-id="123:2085" data-name="Group">
                          <div className="absolute contents inset-[0.45%_0.74%_0.74%_68.77%]" data-node-id="123:2086" data-name="Clip path group">
                            <div className="absolute contents inset-[0.49%_0.76%_0.75%_68.78%]" data-node-id="123:2089" data-name="Group">
                              <div className="absolute contents inset-[0.49%_0.76%_0.75%_68.78%]" data-node-id="123:2090" data-name="Clip path group">
                                <div className="absolute inset-[-22%] mask-position-[699.825px_108.834px,_699.906px_109.295px,_699.825px_108.584px,_699.867px_109.113px,_699.906px_109.295px] mask-size-[235.107px_480.479px,_234.822px_479.957px,_235.185px_480.801px,_235.049px_480.2px,_234.822px_479.957px]" data-node-id="123:2093" style={{ maskImage: `url("${imgGroup83}"), url("${imgGroup84}"), url("${imgGroup47}"), url("${imgGroup85}"), url("${imgGroup86}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup50} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[2.95%_2.34%_3.12%_70.36%]" data-node-id="123:2095" data-name="Clip path group">
              <div className="absolute contents inset-[3.01%_2.35%_3.15%_70.38%]" data-node-id="123:2098" data-name="Group">
                <div className="absolute contents inset-[3.01%_2.35%_3.15%_70.38%]" data-node-id="123:2099" data-name="Clip path group">
                  <div className="absolute contents inset-[2.91%_2.34%_3.12%_70.28%]" data-node-id="123:2102" data-name="Group">
                    <div className="absolute contents inset-[2.91%_2.34%_3.12%_70.28%]" data-node-id="123:2103" data-name="Group">
                      <div className="absolute contents inset-[2.91%_2.34%_3.12%_70.28%]" data-node-id="123:2104" data-name="Clip path group">
                        <div className="absolute contents inset-[3.08%_2.34%_3.14%_70.38%]" data-node-id="123:2107" data-name="Group">
                          <div className="absolute contents inset-[3.08%_2.34%_3.14%_70.38%]" data-node-id="123:2108" data-name="Clip path group">
                            <div className="absolute contents inset-[3.01%_2.35%_3.15%_70.38%]" data-node-id="123:2111" data-name="Group">
                              <div className="absolute contents inset-[3.01%_2.35%_3.15%_70.38%]" data-node-id="123:2112" data-name="Clip path group">
                                <div className="absolute contents inset-[3.01%_2.13%_3.05%_70.21%]" data-node-id="123:2115" data-name="Group">
                                  <div className="absolute contents inset-[3.01%_2.13%_3.05%_70.21%]" data-node-id="123:2116" data-name="Mask group">
                                    <div className="absolute contents inset-[3.01%_2.13%_3.05%_70.21%]" data-node-id="123:2121" data-name="Group">
                                      <div className="absolute contents inset-[3.01%_2.13%_3.05%_70.21%]" data-node-id="123:2122" data-name="Group">
                                        <div className="absolute inset-[3.01%_2.13%_3.05%_70.21%] mask-position-[1.179px_-0.254px,_1.293px_0px,_0.507px_-0.469px,_1.267px_0.363px,_1.293px_0px,_0px_0px] mask-size-[210.413px_456.463px,_210.265px_456.08px,_211.085px_456.678px,_210.325px_455.775px,_210.265px_456.08px,_213.236px_456.551px]" data-node-id="123:2123" style={{ maskImage: `url("${imgRectangle58}"), url("${imgRectangle59}"), url("${imgRectangle47}"), url("${imgRectangle60}"), url("${imgRectangle61}"), url("${imgRectangle62}")` }} data-name="Rectangle">
                                          <div className="absolute inset-0 overflow-hidden pointer-events-none">
                                            <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle66} />
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[3.77%_14.01%_95.27%_81.7%]" data-node-id="123:2124" data-name="Clip path group">
              <div className="absolute contents inset-[3.81%_14.06%_95.36%_81.72%]" data-node-id="123:2127" data-name="Group">
                <div className="absolute contents inset-[3.81%_14.06%_95.36%_81.72%]" data-node-id="123:2128" data-name="Clip path group">
                  <div className="absolute contents inset-[3.77%_13.99%_95.21%_81.7%]" data-node-id="123:2131" data-name="Group">
                    <div className="absolute contents inset-[3.77%_13.99%_95.21%_81.7%]" data-node-id="123:2132" data-name="Group">
                      <div className="absolute contents inset-[3.77%_13.99%_95.21%_81.7%]" data-node-id="123:2133" data-name="Clip path group">
                        <div className="absolute contents inset-[3.77%_14.05%_95.32%_81.72%]" data-node-id="123:2136" data-name="Group">
                          <div className="absolute contents inset-[3.77%_14.05%_95.32%_81.72%]" data-node-id="123:2137" data-name="Clip path group">
                            <div className="absolute contents inset-[3.81%_14.06%_95.36%_81.72%]" data-node-id="123:2140" data-name="Group">
                              <div className="absolute contents inset-[3.81%_14.06%_95.36%_81.72%]" data-node-id="123:2141" data-name="Clip path group">
                                <div className="absolute inset-[-22%] mask-position-[799.55px_125.219px,_799.696px_125.445px,_799.55px_125.219px,_799.664px_125.262px,_799.697px_125.447px] mask-size-[33.066px_4.67px,_32.511px_4.039px,_33.242px_4.991px,_32.667px_4.387px,_32.511px_4.039px]" data-node-id="123:2144" style={{ maskImage: `url("${imgGroup87}"), url("${imgGroup7}"), url("${imgGroup8}"), url("${imgGroup88}"), url("${imgGroup89}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup54} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[3.59%_11.94%_95.08%_87.23%]" data-node-id="123:2146" data-name="Clip path group">
              <div className="absolute contents inset-[3.62%_11.95%_95.16%_87.28%]" data-node-id="123:2149" data-name="Group">
                <div className="absolute contents inset-[3.62%_11.95%_95.16%_87.28%]" data-node-id="123:2150" data-name="Clip path group">
                  <div className="absolute contents inset-[3.59%_11.94%_95.04%_87.2%]" data-node-id="123:2153" data-name="Group">
                    <div className="absolute contents inset-[3.59%_11.94%_95.04%_87.2%]" data-node-id="123:2154" data-name="Group">
                      <div className="absolute contents inset-[3.59%_11.94%_95.04%_87.2%]" data-node-id="123:2155" data-name="Clip path group">
                        <div className="absolute contents inset-[3.61%_11.95%_95.16%_87.27%]" data-node-id="123:2158" data-name="Group">
                          <div className="absolute contents inset-[3.61%_11.95%_95.16%_87.27%]" data-node-id="123:2159" data-name="Clip path group">
                            <div className="absolute contents inset-[3.62%_11.95%_95.16%_87.28%]" data-node-id="123:2162" data-name="Group">
                              <div className="absolute contents inset-[3.62%_11.95%_95.16%_87.28%]" data-node-id="123:2163" data-name="Clip path group">
                                <div className="absolute inset-[-22%] mask-position-[842.18px_124.387px,_842.531px_124.498px,_841.934px_124.387px,_842.492px_124.465px,_842.531px_124.498px] mask-size-[6.402px_6.46px,_5.934px_5.938px,_6.648px_6.655px,_5.976px_5.982px,_5.934px_5.938px]" data-node-id="123:2166" style={{ maskImage: `url("${imgGroup90}"), url("${imgGroup91}"), url("${imgGroup14}"), url("${imgGroup92}"), url("${imgGroup93}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup60} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[13.19%_31.5%_82.67%_68.13%]" data-node-id="123:2168" data-name="Clip path group">
              <div className="absolute contents inset-[13.2%_31.53%_82.7%_68.13%]" data-node-id="123:2171" data-name="Group">
                <div className="absolute contents inset-[13.2%_31.53%_82.7%_68.13%]" data-node-id="123:2172" data-name="Clip path group">
                  <div className="absolute contents inset-[13.18%_31.45%_82.54%_68.12%]" data-node-id="123:2175" data-name="Group">
                    <div className="absolute contents inset-[13.18%_31.45%_82.54%_68.12%]" data-node-id="123:2176" data-name="Group">
                      <div className="absolute contents inset-[13.18%_31.45%_82.54%_68.12%]" data-node-id="123:2177" data-name="Clip path group">
                        <div className="absolute contents inset-[13.19%_31.51%_82.69%_68.13%]" data-node-id="123:2180" data-name="Group">
                          <div className="absolute contents inset-[13.19%_31.51%_82.69%_68.13%]" data-node-id="123:2181" data-name="Clip path group">
                            <div className="absolute contents inset-[13.2%_31.53%_82.7%_68.13%]" data-node-id="123:2184" data-name="Group">
                              <div className="absolute contents inset-[13.2%_31.53%_82.7%_68.13%]" data-node-id="123:2185" data-name="Clip path group">
                                <div className="absolute inset-[0_0.12%_0.15%_68.13%] mask-position-[0px_64.127px,_0px_64.137px,_-0.081px_64.053px,_0px_64.127px,_0px_64.137px] mask-size-[2.87px_20.101px,_2.613px_19.955px,_3.324px_20.796px,_2.756px_20.014px,_2.613px_19.955px]" data-node-id="123:2188" style={{ maskImage: `url("${imgGroup18}"), url("${imgGroup94}"), url("${imgGroup20}"), url("${imgGroup95}"), url("${imgGroup96}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup97} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[20.29%_31.5%_72.23%_68.13%]" data-node-id="123:2190" data-name="Clip path group">
              <div className="absolute contents inset-[20.36%_31.53%_72.24%_68.13%]" data-node-id="123:2193" data-name="Group">
                <div className="absolute contents inset-[20.36%_31.53%_72.24%_68.13%]" data-node-id="123:2194" data-name="Clip path group">
                  <div className="absolute contents inset-[20.2%_31.45%_72.1%_68.12%]" data-node-id="123:2197" data-name="Group">
                    <div className="absolute contents inset-[20.2%_31.45%_72.1%_68.12%]" data-node-id="123:2198" data-name="Group">
                      <div className="absolute contents inset-[20.2%_31.45%_72.1%_68.12%]" data-node-id="123:2199" data-name="Clip path group">
                        <div className="absolute contents inset-[20.35%_31.51%_72.23%_68.13%]" data-node-id="123:2202" data-name="Group">
                          <div className="absolute contents inset-[20.35%_31.51%_72.23%_68.13%]" data-node-id="123:2203" data-name="Clip path group">
                            <div className="absolute contents inset-[20.36%_31.53%_72.24%_68.13%]" data-node-id="123:2206" data-name="Group">
                              <div className="absolute contents inset-[20.36%_31.53%_72.24%_68.13%]" data-node-id="123:2207" data-name="Clip path group">
                                <div className="absolute inset-[0_0.12%_0.15%_68.13%] mask-position-[0px_98.582px,_0px_98.934px,_-0.081px_98.154px,_0px_98.893px,_0px_98.936px] mask-size-[2.87px_36.37px,_2.613px_35.987px,_3.324px_37.433px,_2.756px_36.061px,_2.613px_35.987px]" data-node-id="123:2210" style={{ maskImage: `url("${imgGroup24}"), url("${imgGroup98}"), url("${imgGroup26}"), url("${imgGroup99}"), url("${imgGroup100}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup97} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[29.34%_31.5%_63.17%_68.13%]" data-node-id="123:2212" data-name="Clip path group">
              <div className="absolute contents inset-[29.38%_31.53%_63.2%_68.13%]" data-node-id="123:2215" data-name="Group">
                <div className="absolute contents inset-[29.38%_31.53%_63.2%_68.13%]" data-node-id="123:2216" data-name="Clip path group">
                  <div className="absolute contents inset-[29.27%_31.45%_63.03%_68.12%]" data-node-id="123:2219" data-name="Group">
                    <div className="absolute contents inset-[29.27%_31.45%_63.03%_68.12%]" data-node-id="123:2220" data-name="Group">
                      <div className="absolute contents inset-[29.27%_31.45%_63.03%_68.12%]" data-node-id="123:2221" data-name="Clip path group">
                        <div className="absolute contents inset-[29.37%_31.51%_63.17%_68.13%]" data-node-id="123:2224" data-name="Group">
                          <div className="absolute contents inset-[29.37%_31.51%_63.17%_68.13%]" data-node-id="123:2225" data-name="Clip path group">
                            <div className="absolute contents inset-[29.38%_31.53%_63.2%_68.13%]" data-node-id="123:2228" data-name="Group">
                              <div className="absolute contents inset-[29.38%_31.53%_63.2%_68.13%]" data-node-id="123:2229" data-name="Clip path group">
                                <div className="absolute inset-[0_0.12%_0.15%_68.13%] mask-position-[0px_142.609px,_0px_142.762px,_-0.081px_142.242px,_0px_142.76px,_0px_142.764px] mask-size-[2.87px_36.373px,_2.613px_36.107px,_3.324px_37.433px,_2.756px_36.225px,_2.613px_36.107px]" data-node-id="123:2232" style={{ maskImage: `url("${imgGroup29}"), url("${imgGroup101}"), url("${imgGroup26}"), url("${imgGroup102}"), url("${imgGroup103}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup97} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[22.76%_0.12%_65.25%_99.51%]" data-node-id="123:2234" data-name="Clip path group">
              <div className="absolute contents inset-[22.8%_0.12%_65.3%_99.54%]" data-node-id="123:2237" data-name="Group">
                <div className="absolute contents inset-[22.8%_0.12%_65.3%_99.54%]" data-node-id="123:2238" data-name="Clip path group">
                  <div className="absolute contents inset-[22.76%_0.08%_65.25%_99.49%]" data-node-id="123:2241" data-name="Group">
                    <div className="absolute contents inset-[22.76%_0.08%_65.25%_99.49%]" data-node-id="123:2242" data-name="Group">
                      <div className="absolute contents inset-[22.76%_0.08%_65.25%_99.49%]" data-node-id="123:2243" data-name="Clip path group">
                        <div className="absolute contents inset-[22.77%_0.12%_65.29%_99.52%]" data-node-id="123:2246" data-name="Group">
                          <div className="absolute contents inset-[22.77%_0.12%_65.29%_99.52%]" data-node-id="123:2247" data-name="Clip path group">
                            <div className="absolute contents inset-[22.8%_0.12%_65.3%_99.54%]" data-node-id="123:2250" data-name="Group">
                              <div className="absolute contents inset-[22.8%_0.12%_65.3%_99.54%]" data-node-id="123:2251" data-name="Clip path group">
                                <div className="absolute inset-[0_0.12%_0.15%_68.13%] mask-position-[241.924px_110.633px,_242.181px_110.813px,_241.752px_110.633px,_241.989px_110.656px,_242.181px_110.813px] mask-size-[2.87px_58.229px,_2.613px_57.842px,_3.324px_58.229px,_2.805px_58.024px,_2.613px_57.842px]" data-node-id="123:2254" style={{ maskImage: `url("${imgGroup33}"), url("${imgGroup104}"), url("${imgGroup75}"), url("${imgGroup105}"), url("${imgGroup106}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup38} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[0_0.4%_0.21%_68.45%]" data-node-id="123:2256" data-name="Clip path group">
              <div className="absolute contents inset-[0_0.46%_0.27%_68.47%]" data-node-id="123:2259" data-name="Group">
                <div className="absolute contents inset-[0_0.46%_0.27%_68.47%]" data-node-id="123:2260" data-name="Clip path group">
                  <div className="absolute contents inset-[0_0.4%_0.21%_68.45%]" data-node-id="123:2263" data-name="Group">
                    <div className="absolute contents inset-[0_0.4%_0.21%_68.45%]" data-node-id="123:2264" data-name="Group">
                      <div className="absolute contents inset-[0_0.4%_0.21%_68.45%]" data-node-id="123:2265" data-name="Clip path group">
                        <div className="absolute contents inset-[0_0.46%_0.23%_68.46%]" data-node-id="123:2268" data-name="Group">
                          <div className="absolute contents inset-[0_0.46%_0.23%_68.46%]" data-node-id="123:2269" data-name="Clip path group">
                            <div className="absolute contents inset-[0_0.46%_0.27%_68.47%]" data-node-id="123:2272" data-name="Group">
                              <div className="absolute contents inset-[0_0.46%_0.27%_68.47%]" data-node-id="123:2273" data-name="Clip path group">
                                <div className="absolute inset-[-22%] mask-position-[697.332px_106.92px,_697.533px_106.92px,_697.332px_106.92px,_697.478px_106.92px,_697.533px_106.92px] mask-size-[240.171px_484.961px,_239.568px_484.707px,_240.171px_484.961px,_239.629px_484.902px,_239.568px_484.707px]" data-node-id="123:2276" style={{ maskImage: `url("${imgGroup39}"), url("${imgGroup107}"), url("${imgGroup41}"), url("${imgGroup108}"), url("${imgGroup109}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup82} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bg-[#f7f6d8] border-20 border-[#f9dd8a] border-solid h-[975px] left-[89px] overflow-auto rounded-[80px] top-[5284px] w-[1286px]" data-node-id="123:2278">
          <div className="[word-break:break-word] absolute contents left-[67px] not-italic top-[43px]" data-node-id="123:2279">
            <p className="absolute font-['Poppins:ExtraBold'] h-[109px] leading-[normal] left-[77px] text-[#f9dd8a] text-[90px] top-[53px] tracking-[2.7px] w-[121px]" data-node-id="123:2280">
              05
            </p>
            <p className="absolute font-['Times_New_Roman:Bold_Italic'] h-[53px] leading-[30px] left-[227px] text-[#223956] text-[35px] top-[99px] tracking-[1.05px] w-[657px]" data-node-id="123:2281">{`Website - Padalia `}</p>
          </div>
          <div className="absolute content-stretch flex flex-col h-[194px] items-end left-[144px] top-[216px] w-[927px]" data-node-id="123:2282">
            <p className="[word-break:break-word] font-['Poppins:Regular'] leading-[0] not-italic relative shrink-0 text-[#223956] text-[25px] tracking-[0.75px] w-full" data-node-id="123:2283">
              <span className="leading-[30px]">{`Design de interface para o site de uma `}</span>
              <span className="font-['Poppins:Medium'] leading-[30px]">{`padaria homebakery `}</span>
              <span className="leading-[30px]">focado em trazer visibilidade para uma vendedora de pães caseiros. O objetivo foi criar uma experiência online acolhedora e convidativa, que transmitisse o sabor e a tradição dos pães caseiros. O design explorou tons quentes e texturas, com foco na apresentação visual dos produtos e na facilidade de navegação.</span>
            </p>
          </div>
          <div className="absolute h-[43px] left-[82px] top-[218px] w-[41px]" data-node-id="123:2284">
            <div className="absolute inset-[0_0.55%_0_0]">
              <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgVector2} />
            </div>
          </div>
          <div className="absolute h-[913px] left-[82px] overflow-clip top-[461px] w-[1345px]" data-node-id="123:2285" data-name="mockups (7) 1">
            <div className="absolute contents inset-[0.02%_50.67%_50.4%_0]" data-node-id="123:2286" data-name="Clip path group">
              <div className="absolute contents inset-[0_50.67%_50.4%_0]" data-node-id="123:2289" data-name="Group">
                <div className="absolute contents inset-[0_50.67%_50.4%_0]" data-node-id="123:2290" data-name="Group">
                  <div className="absolute contents inset-[0_50.67%_50.4%_0]" data-node-id="123:2291" data-name="Clip path group">
                    <div className="absolute contents inset-[0.02%_50.72%_50.49%_0]" data-node-id="123:2294" data-name="Group">
                      <div className="absolute contents inset-[0.02%_50.72%_50.49%_0]" data-node-id="123:2295" data-name="Clip path group">
                        <div className="absolute contents inset-[0.02%_50.72%_50.47%_0]" data-node-id="123:2298" data-name="Group">
                          <div className="absolute contents inset-[0.02%_50.72%_50.47%_0]" data-node-id="123:2299" data-name="Mask group">
                            <div className="absolute contents inset-[0.02%_50.72%_50.47%_0]" data-node-id="123:2304" data-name="Group">
                              <div className="absolute contents inset-[0.02%_50.72%_50.47%_0]" data-node-id="123:2305" data-name="Group">
                                <div className="absolute inset-[0.02%_50.72%_50.47%_0] mask-position-[0px_0px,_0px_-0.188px,_0px_0px,_0px_0px] mask-size-[663.541px_452.619px,_663.541px_452.807px,_662.802px_451.881px,_662.839px_452.059px]" data-node-id="123:2306" style={{ maskImage: `url("${imgRectangle67}"), url("${imgRectangle68}"), url("${imgRectangle69}"), url("${imgRectangle70}")` }} data-name="Rectangle">
                                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                                    <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle71} />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[50.4%_0.04%_0.02%_50.6%]" data-node-id="123:2307" data-name="Clip path group">
              <div className="absolute contents inset-[50.4%_0.01%_0_50.6%]" data-node-id="123:2310" data-name="Group">
                <div className="absolute contents inset-[50.4%_0.01%_0_50.6%]" data-node-id="123:2311" data-name="Group">
                  <div className="absolute contents inset-[50.4%_0.01%_0_50.6%]" data-node-id="123:2312" data-name="Clip path group">
                    <div className="absolute contents inset-[50.44%_0.07%_0.08%_50.66%]" data-node-id="123:2315" data-name="Group">
                      <div className="absolute contents inset-[50.44%_0.07%_0.08%_50.66%]" data-node-id="123:2316" data-name="Clip path group">
                        <div className="absolute contents inset-[50.44%_0.06%_0.04%_50.66%]" data-node-id="123:2319" data-name="Group">
                          <div className="absolute contents inset-[50.44%_0.06%_0.04%_50.66%]" data-node-id="123:2320" data-name="Mask group">
                            <div className="absolute contents inset-[50.44%_0.06%_0.04%_50.66%]" data-node-id="123:2325" data-name="Group">
                              <div className="absolute contents inset-[50.44%_0.06%_0.04%_50.66%]" data-node-id="123:2326" data-name="Group">
                                <div className="absolute inset-[50.44%_0.06%_0.04%_50.66%] mask-position-[-0.808px_-0.367px,_-0.808px_-0.367px,_0px_0px,_0px_0px] mask-size-[663.91px_452.619px,_664.28px_452.807px,_662.733px_451.702px,_662.839px_452.059px]" data-node-id="123:2327" style={{ maskImage: `url("${imgRectangle72}"), url("${imgRectangle73}"), url("${imgRectangle74}"), url("${imgRectangle75}")` }} data-name="Rectangle">
                                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                                    <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle76} />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[0.02%_0.04%_50.4%_50.6%]" data-node-id="123:2328" data-name="Clip path group">
              <div className="absolute contents inset-[0_0.01%_50.4%_50.6%]" data-node-id="123:2331" data-name="Group">
                <div className="absolute contents inset-[0_0.01%_50.4%_50.6%]" data-node-id="123:2332" data-name="Group">
                  <div className="absolute contents inset-[0_0.01%_50.4%_50.6%]" data-node-id="123:2333" data-name="Clip path group">
                    <div className="absolute contents inset-[0.02%_0.07%_50.49%_50.66%]" data-node-id="123:2336" data-name="Group">
                      <div className="absolute contents inset-[0.02%_0.07%_50.49%_50.66%]" data-node-id="123:2337" data-name="Clip path group">
                        <div className="absolute contents inset-[0.02%_0.06%_50.47%_50.66%]" data-node-id="123:2340" data-name="Group">
                          <div className="absolute contents inset-[0.02%_0.06%_50.47%_50.66%]" data-node-id="123:2341" data-name="Mask group">
                            <div className="absolute contents inset-[0.02%_0.06%_50.47%_50.66%]" data-node-id="123:2346" data-name="Group">
                              <div className="absolute contents inset-[0.02%_0.06%_50.47%_50.66%]" data-node-id="123:2347" data-name="Group">
                                <div className="absolute inset-[0.02%_0.06%_50.47%_50.66%] mask-position-[-0.808px_0px,_-0.808px_-0.188px,_0px_0px,_0px_0px] mask-size-[663.91px_452.619px,_664.28px_452.807px,_662.733px_451.881px,_662.839px_452.059px]" data-node-id="123:2348" style={{ maskImage: `url("${imgRectangle72}"), url("${imgRectangle73}"), url("${imgRectangle77}"), url("${imgRectangle78}")` }} data-name="Rectangle">
                                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                                    <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle79} />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[50.4%_50.67%_0.02%_0]" data-node-id="123:2349" data-name="Clip path group">
              <div className="absolute contents inset-[50.4%_50.67%_0_0]" data-node-id="123:2352" data-name="Group">
                <div className="absolute contents inset-[50.4%_50.67%_0_0]" data-node-id="123:2353" data-name="Group">
                  <div className="absolute contents inset-[50.4%_50.67%_0_0]" data-node-id="123:2354" data-name="Clip path group">
                    <div className="absolute contents inset-[50.44%_50.72%_0.08%_0]" data-node-id="123:2357" data-name="Group">
                      <div className="absolute contents inset-[50.44%_50.72%_0.08%_0]" data-node-id="123:2358" data-name="Clip path group">
                        <div className="absolute contents inset-[50.44%_50.72%_0.04%_0]" data-node-id="123:2361" data-name="Group">
                          <div className="absolute contents inset-[50.44%_50.72%_0.04%_0]" data-node-id="123:2362" data-name="Mask group">
                            <div className="absolute contents inset-[50.44%_50.72%_0.04%_0]" data-node-id="123:2367" data-name="Group">
                              <div className="absolute contents inset-[50.44%_50.72%_0.04%_0]" data-node-id="123:2368" data-name="Group">
                                <div className="absolute inset-[50.44%_50.72%_0.04%_0] mask-position-[0px_-0.367px,_0px_-0.367px,_0px_0px,_0px_0px] mask-size-[663.541px_452.619px,_663.541px_452.807px,_662.802px_451.702px,_662.839px_452.059px]" data-node-id="123:2369" style={{ maskImage: `url("${imgRectangle67}"), url("${imgRectangle68}"), url("${imgRectangle80}"), url("${imgRectangle81}")` }} data-name="Rectangle">
                                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                                    <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle82} />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bg-[#f7f6d8] border-20 border-[#f9dd8a] border-solid h-[1093px] left-[81px] overflow-auto rounded-[80px] top-[536px] w-[1286px]" data-node-id="123:2370">
          <div className="[word-break:break-word] absolute contents left-[67px] top-[43px]" data-node-id="123:2371">
            <p className="absolute font-['Poppins:ExtraBold'] h-[109px] leading-[normal] left-[77px] not-italic text-[#f9dd8a] text-[90px] top-[53px] tracking-[2.7px] w-[107px]" data-node-id="123:2372">
              01
            </p>
            <div className="absolute font-['Times_New_Roman:Bold_Italic'] h-[181px] leading-[0] left-[223px] not-italic text-[#223956] text-[0px] top-[91px] tracking-[1.05px] w-[512px]" data-node-id="123:2373">
              <p className="leading-[30px] mb-0 text-[35px]">App (Kotlin) - Minha Estante</p>
              <p className="font-['Times_New_Roman:Regular'] leading-[34px] text-[25px]">Desenvolvido por: Equipe (Programação para Dispositivos Móveis 2026.1) - Contribuição no front-end e design da interface.</p>
            </div>
            <a className="absolute block font-['Poppins:SemiBold_Italic'] h-[41px] italic leading-[0] left-[223px] text-[#223956] text-[20px] top-[240px] tracking-[0.6px] w-[384px]" href="https://github.com/TiaguViana/Minha-Estante" data-node-id="123:2374" target="_blank">
              <p className="[text-underline-position:from-font] cursor-pointer decoration-from-font decoration-solid leading-[30px] underline">REPOSITÓRIO DO PROJETO.</p>
            </a>
          </div>
          <div className="absolute contents left-[74px] top-[341px]" data-node-id="123:2375">
            <div className="absolute bg-[#f9dd8a] h-[45px] left-[84px] top-[410px] w-[477px]" data-node-id="123:2376" />
            <p className="[word-break:break-word] absolute font-['Times_New_Roman:Bold_Italic'] h-[119px] leading-[50px] left-[88px] not-italic text-[#223956] text-[50px] top-[351px] tracking-[1.5px] w-[625px]" data-node-id="123:2377">
              Sua jornada literária, organizada e segura.
            </p>
          </div>
          <div className="[word-break:break-word] absolute content-stretch flex flex-col font-['Poppins:Regular'] gap-[24px] h-[420px] items-end leading-[0] left-[140px] not-italic text-[#223956] text-[0px] top-[503px] tracking-[0.6px] w-[501px]" data-node-id="123:2378">
            <p className="relative shrink-0 w-full" data-node-id="123:2379">
              <span className="font-['Poppins:SemiBold'] leading-[30px] text-[20px]">Organize seus Livros:</span>
              <span className="leading-[30px] text-[20px]">{` Registre livros lidos, em andamento, favoritos e avalie-os com notas e descrições.`}</span>
            </p>
            <p className="relative shrink-0 w-full" data-node-id="123:2380">
              <span className="font-['Poppins:SemiBold'] leading-[30px] text-[20px]">{`Busca Integrada: `}</span>
              <span className="leading-[30px] text-[20px]">Encontre livros facilmente através da integração com a Google Books API.</span>
            </p>
            <p className="relative shrink-0 w-full" data-node-id="123:2381">
              <span className="font-['Poppins:SemiBold'] leading-[30px] text-[20px]">Estante Secreta:</span>
              <span className="leading-[30px] text-[20px]">{` Proteja suas leituras privadas com autenticação biométrica (digital ou Face ID).`}</span>
            </p>
            <p className="relative shrink-0 w-full" data-node-id="123:2382">
              <span className="font-['Poppins:SemiBold'] leading-[30px] text-[20px]">Acessibilidade e Personalização:</span>
              <span className="leading-[30px] text-[20px]">{` Suporte para leitores de tela, fontes escaláveis e Modo Escuro nativo.`}</span>
            </p>
            <p className="relative shrink-0 w-full" data-node-id="123:2383">
              <span className="font-['Poppins:SemiBold'] leading-[30px] text-[20px]">{`Internacionalização: `}</span>
              <span className="leading-[30px] text-[20px]">Disponível em Português e Inglês.</span>
            </p>
          </div>
          <div className="absolute h-[43px] left-[78px] top-[505px] w-[41px]" data-node-id="123:2384">
            <div className="absolute inset-[0_0.55%_0_0]">
              <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgVector2} />
            </div>
          </div>
          <div className="absolute h-[43px] left-[78px] top-[625px] w-[41px]" data-node-id="123:2385">
            <div className="absolute inset-[0_0.55%_0_0]">
              <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgVector2} />
            </div>
          </div>
          <div className="absolute h-[43px] left-[78px] top-[703px] w-[41px]" data-node-id="123:2386">
            <div className="absolute inset-[0_0.55%_0_0]">
              <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgVector2} />
            </div>
          </div>
          <div className="absolute h-[43px] left-[78px] top-[823px] w-[41px]" data-node-id="123:2387">
            <div className="absolute inset-[0_0.55%_0_0]">
              <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgVector2} />
            </div>
          </div>
          <div className="absolute h-[43px] left-[78px] top-[937px] w-[41px]" data-node-id="123:2388">
            <div className="absolute inset-[0_0.55%_0_0]">
              <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgVector2} />
            </div>
          </div>
          <div className="absolute h-[624px] left-[749px] overflow-clip top-[191px] w-[906px]" data-node-id="123:2389" data-name="Vermelho Verde e Azul Moderno Lançamentos Banner (3) 1">
            <div className="absolute contents inset-[0.41%_68.84%_0.52%_0.62%]" data-node-id="123:2390" data-name="Clip path group">
              <div className="absolute contents inset-[0.49%_68.85%_0.54%_0.65%]" data-node-id="123:2393" data-name="Group">
                <div className="absolute contents inset-[0.49%_68.85%_0.54%_0.65%]" data-node-id="123:2394" data-name="Clip path group">
                  <div className="absolute contents inset-[0.41%_68.84%_0.41%_0.61%]" data-node-id="123:2397" data-name="Group">
                    <div className="absolute contents inset-[0.41%_68.84%_0.41%_0.61%]" data-node-id="123:2398" data-name="Group">
                      <div className="absolute contents inset-[0.41%_68.84%_0.41%_0.61%]" data-node-id="123:2399" data-name="Clip path group">
                        <div className="absolute contents inset-[0.46%_68.84%_0.52%_0.63%]" data-node-id="123:2402" data-name="Group">
                          <div className="absolute contents inset-[0.46%_68.84%_0.52%_0.63%]" data-node-id="123:2403" data-name="Clip path group">
                            <div className="absolute contents inset-[0.49%_68.85%_0.54%_0.65%]" data-node-id="123:2406" data-name="Group">
                              <div className="absolute contents inset-[0.49%_68.85%_0.54%_0.65%]" data-node-id="123:2407" data-name="Clip path group">
                                <div className="absolute inset-[-22%] mask-position-[204.947px_139.869px,_205.185px_140.338px,_204.84px_139.869px,_204.997px_140.18px,_205.185px_140.338px] mask-size-[276.66px_618.141px,_276.324px_617.592px,_276.768px_618.822px,_276.611px_617.83px,_276.324px_617.592px]" data-node-id="123:2410" style={{ maskImage: `url("${imgGroup110}"), url("${imgGroup111}"), url("${imgGroup112}"), url("${imgGroup113}"), url("${imgGroup114}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup115} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[2.96%_70.41%_2.9%_2.24%]" data-node-id="123:2412" data-name="Clip path group">
              <div className="absolute contents inset-[3.01%_70.44%_2.94%_2.25%]" data-node-id="123:2415" data-name="Group">
                <div className="absolute contents inset-[3.01%_70.44%_2.94%_2.25%]" data-node-id="123:2416" data-name="Clip path group">
                  <div className="absolute contents inset-[2.9%_70.41%_2.9%_2.18%]" data-node-id="123:2419" data-name="Group">
                    <div className="absolute contents inset-[2.9%_70.41%_2.9%_2.18%]" data-node-id="123:2420" data-name="Group">
                      <div className="absolute contents inset-[2.9%_70.41%_2.9%_2.18%]" data-node-id="123:2421" data-name="Clip path group">
                        <div className="absolute contents inset-[2.99%_70.42%_2.9%_2.26%]" data-node-id="123:2424" data-name="Group">
                          <div className="absolute contents inset-[2.99%_70.42%_2.9%_2.26%]" data-node-id="123:2425" data-name="Clip path group">
                            <div className="absolute contents inset-[3.01%_70.44%_2.94%_2.25%]" data-node-id="123:2428" data-name="Group">
                              <div className="absolute contents inset-[3.01%_70.44%_2.94%_2.25%]" data-node-id="123:2429" data-name="Clip path group">
                                <div className="absolute contents inset-[2.86%_70.43%_2.8%_2.25%]" data-node-id="123:2432" data-name="Group">
                                  <div className="absolute contents inset-[2.86%_70.43%_2.8%_2.25%]" data-node-id="123:2433" data-name="Group">
                                    <div className="absolute inset-[2.86%_70.43%_2.8%_2.25%] mask-position-[-0.131px_0.637px,_-0.001px_0.961px,_-0.673px_0.287px,_0.115px_0.807px,_-0.002px_0.961px] mask-size-[247.839px_587.4px,_247.425px_586.871px,_248.381px_587.752px,_247.466px_587.232px,_247.425px_586.871px]" data-node-id="123:2434" style={{ maskImage: `url("${imgRectangle83}"), url("${imgRectangle84}"), url("${imgRectangle85}"), url("${imgRectangle86}"), url("${imgRectangle87}")` }} data-name="Rectangle">
                                      <div className="absolute inset-0 overflow-hidden pointer-events-none">
                                        <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle88} />
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[3.75%_82.16%_95.3%_13.58%]" data-node-id="123:2435" data-name="Clip path group">
              <div className="absolute contents inset-[3.82%_82.17%_95.35%_13.61%]" data-node-id="123:2438" data-name="Group">
                <div className="absolute contents inset-[3.82%_82.17%_95.35%_13.61%]" data-node-id="123:2439" data-name="Clip path group">
                  <div className="absolute contents inset-[3.73%_82.16%_95.3%_13.58%]" data-node-id="123:2442" data-name="Group">
                    <div className="absolute contents inset-[3.73%_82.16%_95.3%_13.58%]" data-node-id="123:2443" data-name="Group">
                      <div className="absolute contents inset-[3.73%_82.16%_95.3%_13.58%]" data-node-id="123:2444" data-name="Clip path group">
                        <div className="absolute contents inset-[3.82%_82.16%_95.32%_13.6%]" data-node-id="123:2447" data-name="Group">
                          <div className="absolute contents inset-[3.82%_82.16%_95.32%_13.6%]" data-node-id="123:2448" data-name="Clip path group">
                            <div className="absolute contents inset-[3.82%_82.17%_95.35%_13.61%]" data-node-id="123:2451" data-name="Group">
                              <div className="absolute contents inset-[3.82%_82.17%_95.35%_13.61%]" data-node-id="123:2452" data-name="Clip path group">
                                <div className="absolute inset-[-22%] mask-position-[322.328px_160.682px,_322.611px_161.123px,_322.328px_160.584px,_322.516px_161.104px,_322.611px_161.123px] mask-size-[38.637px_5.944px,_38.258px_5.195px,_38.637px_6.041px,_38.418px_5.385px,_38.258px_5.195px]" data-node-id="123:2455" style={{ maskImage: `url("${imgGroup116}"), url("${imgGroup117}"), url("${imgGroup118}"), url("${imgGroup119}"), url("${imgGroup120}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup121} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[3.6%_80%_95.07%_19.15%]" data-node-id="123:2457" data-name="Clip path group">
              <div className="absolute contents inset-[3.62%_80.06%_95.15%_19.17%]" data-node-id="123:2460" data-name="Group">
                <div className="absolute contents inset-[3.62%_80.06%_95.15%_19.17%]" data-node-id="123:2461" data-name="Clip path group">
                  <div className="absolute contents inset-[3.6%_79.98%_95.02%_19.15%]" data-node-id="123:2464" data-name="Group">
                    <div className="absolute contents inset-[3.6%_79.98%_95.02%_19.15%]" data-node-id="123:2465" data-name="Group">
                      <div className="absolute contents inset-[3.6%_79.98%_95.02%_19.15%]" data-node-id="123:2466" data-name="Clip path group">
                        <div className="absolute contents inset-[3.62%_80.05%_95.12%_19.15%]" data-node-id="123:2469" data-name="Group">
                          <div className="absolute contents inset-[3.62%_80.05%_95.12%_19.15%]" data-node-id="123:2470" data-name="Clip path group">
                            <div className="absolute contents inset-[3.62%_80.06%_95.15%_19.17%]" data-node-id="123:2473" data-name="Group">
                              <div className="absolute contents inset-[3.62%_80.06%_95.15%_19.17%]" data-node-id="123:2474" data-name="Clip path group">
                                <div className="absolute inset-[-22%] mask-position-[372.793px_159.719px,_373.017px_159.896px,_372.793px_159.719px,_372.854px_159.857px,_373.017px_159.898px] mask-size-[7.685px_8.352px,_6.983px_7.643px,_7.885px_8.631px,_7.192px_7.873px,_6.983px_7.643px]" data-node-id="123:2477" style={{ maskImage: `url("${imgGroup122}"), url("${imgGroup123}"), url("${imgGroup124}"), url("${imgGroup125}"), url("${imgGroup126}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup127} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[13.22%_99.65%_82.63%_0]" data-node-id="123:2479" data-name="Clip path group">
              <div className="absolute contents inset-[13.23%_99.66%_82.66%_0]" data-node-id="123:2482" data-name="Group">
                <div className="absolute contents inset-[13.23%_99.66%_82.66%_0]" data-node-id="123:2483" data-name="Clip path group">
                  <div className="absolute contents inset-[13.14%_99.65%_82.57%_0]" data-node-id="123:2486" data-name="Group">
                    <div className="absolute contents inset-[13.14%_99.65%_82.57%_0]" data-node-id="123:2487" data-name="Group">
                      <div className="absolute contents inset-[13.14%_99.65%_82.57%_0]" data-node-id="123:2488" data-name="Clip path group">
                        <div className="absolute contents inset-[13.22%_99.65%_82.64%_0]" data-node-id="123:2491" data-name="Group">
                          <div className="absolute contents inset-[13.22%_99.65%_82.64%_0]" data-node-id="123:2492" data-name="Clip path group">
                            <div className="absolute contents inset-[13.23%_99.66%_82.66%_0]" data-node-id="123:2495" data-name="Group">
                              <div className="absolute contents inset-[13.23%_99.66%_82.66%_0]" data-node-id="123:2496" data-name="Clip path group">
                                <div className="absolute inset-[-22%] mask-position-[199.32px_219.799px,_199.32px_219.809px,_199.32px_219.273px,_199.32px_219.799px,_199.32px_219.809px] mask-size-[3.154px_25.865px,_3.071px_25.676px,_3.154px_26.756px,_3.154px_25.815px,_3.071px_25.676px]" data-node-id="123:2499" style={{ maskImage: `url("${imgGroup128}"), url("${imgGroup129}"), url("${imgGroup130}"), url("${imgGroup131}"), url("${imgGroup132}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup133} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[20.33%_99.65%_72.17%_0]" data-node-id="123:2501" data-name="Clip path group">
              <div className="absolute contents inset-[20.4%_99.66%_72.18%_0]" data-node-id="123:2504" data-name="Group">
                <div className="absolute contents inset-[20.4%_99.66%_72.18%_0]" data-node-id="123:2505" data-name="Clip path group">
                  <div className="absolute contents inset-[20.33%_99.65%_72.06%_0]" data-node-id="123:2508" data-name="Group">
                    <div className="absolute contents inset-[20.33%_99.65%_72.06%_0]" data-node-id="123:2509" data-name="Group">
                      <div className="absolute contents inset-[20.33%_99.65%_72.06%_0]" data-node-id="123:2510" data-name="Clip path group">
                        <div className="absolute contents inset-[20.38%_99.65%_72.17%_0]" data-node-id="123:2513" data-name="Group">
                          <div className="absolute contents inset-[20.38%_99.65%_72.17%_0]" data-node-id="123:2514" data-name="Clip path group">
                            <div className="absolute contents inset-[20.4%_99.66%_72.18%_0]" data-node-id="123:2517" data-name="Group">
                              <div className="absolute contents inset-[20.4%_99.66%_72.18%_0]" data-node-id="123:2518" data-name="Clip path group">
                                <div className="absolute inset-[-22%] mask-position-[199.32px_264.15px,_199.32px_264.588px,_199.32px_264.15px,_199.32px_264.461px,_199.32px_264.59px] mask-size-[3.154px_46.785px,_3.071px_46.307px,_3.154px_47.469px,_3.154px_46.475px,_3.071px_46.307px]" data-node-id="123:2521" style={{ maskImage: `url("${imgGroup134}"), url("${imgGroup135}"), url("${imgGroup136}"), url("${imgGroup137}"), url("${imgGroup138}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup133} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[29.41%_99.65%_63.09%_0]" data-node-id="123:2523" data-name="Clip path group">
              <div className="absolute contents inset-[29.44%_99.66%_63.11%_0]" data-node-id="123:2526" data-name="Group">
                <div className="absolute contents inset-[29.44%_99.66%_63.11%_0]" data-node-id="123:2527" data-name="Clip path group">
                  <div className="absolute contents inset-[29.32%_99.65%_63.07%_0]" data-node-id="123:2530" data-name="Group">
                    <div className="absolute contents inset-[29.32%_99.65%_63.07%_0]" data-node-id="123:2531" data-name="Group">
                      <div className="absolute contents inset-[29.32%_99.65%_63.07%_0]" data-node-id="123:2532" data-name="Clip path group">
                        <div className="absolute contents inset-[29.41%_99.65%_63.09%_0]" data-node-id="123:2535" data-name="Group">
                          <div className="absolute contents inset-[29.41%_99.65%_63.09%_0]" data-node-id="123:2536" data-name="Clip path group">
                            <div className="absolute contents inset-[29.44%_99.66%_63.11%_0]" data-node-id="123:2539" data-name="Group">
                              <div className="absolute contents inset-[29.44%_99.66%_63.11%_0]" data-node-id="123:2540" data-name="Clip path group">
                                <div className="absolute inset-[-22%] mask-position-[199.32px_320.793px,_199.32px_320.984px,_199.32px_320.252px,_199.32px_320.805px,_199.32px_320.982px] mask-size-[3.154px_46.801px,_3.071px_46.461px,_3.154px_47.469px,_3.154px_46.788px,_3.071px_46.461px]" data-node-id="123:2543" style={{ maskImage: `url("${imgGroup139}"), url("${imgGroup140}"), url("${imgGroup136}"), url("${imgGroup141}"), url("${imgGroup142}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup133} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[22.82%_68.21%_65.15%_31.42%]" data-node-id="123:2545" data-name="Clip path group">
              <div className="absolute contents inset-[22.85%_68.21%_65.22%_31.46%]" data-node-id="123:2548" data-name="Group">
                <div className="absolute contents inset-[22.85%_68.21%_65.22%_31.46%]" data-node-id="123:2549" data-name="Clip path group">
                  <div className="absolute contents inset-[22.82%_68.15%_65.15%_31.42%]" data-node-id="123:2552" data-name="Group">
                    <div className="absolute contents inset-[22.82%_68.15%_65.15%_31.42%]" data-node-id="123:2553" data-name="Group">
                      <div className="absolute contents inset-[22.82%_68.15%_65.15%_31.42%]" data-node-id="123:2554" data-name="Clip path group">
                        <div className="absolute contents inset-[22.84%_68.21%_65.21%_31.44%]" data-node-id="123:2557" data-name="Group">
                          <div className="absolute contents inset-[22.84%_68.21%_65.21%_31.44%]" data-node-id="123:2558" data-name="Clip path group">
                            <div className="absolute contents inset-[22.85%_68.21%_65.22%_31.46%]" data-node-id="123:2561" data-name="Group">
                              <div className="absolute contents inset-[22.85%_68.21%_65.22%_31.46%]" data-node-id="123:2562" data-name="Clip path group">
                                <div className="absolute inset-[0_68.21%_-0.07%_0] mask-position-[284.677px_142.406px,_284.982px_142.592px,_284.653px_142.406px,_284.81px_142.512px,_284.982px_142.592px] mask-size-[3.376px_75.088px,_3.071px_74.43px,_3.943px_75.088px,_3.243px_74.568px,_3.071px_74.43px]" data-node-id="123:2565" style={{ maskImage: `url("${imgGroup143}"), url("${imgGroup144}"), url("${imgGroup145}"), url("${imgGroup146}"), url("${imgGroup147}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup148} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[0_68.49%_0_0.26%]" data-node-id="123:2567" data-name="Clip path group">
              <div className="absolute contents inset-[0_68.54%_0.05%_0.34%]" data-node-id="123:2570" data-name="Group">
                <div className="absolute contents inset-[0_68.54%_0.05%_0.34%]" data-node-id="123:2571" data-name="Clip path group">
                  <div className="absolute contents inset-[0_68.49%_0_0.26%]" data-node-id="123:2574" data-name="Group">
                    <div className="absolute contents inset-[0_68.49%_0_0.26%]" data-node-id="123:2575" data-name="Group">
                      <div className="absolute contents inset-[0_68.49%_0_0.26%]" data-node-id="123:2576" data-name="Clip path group">
                        <div className="absolute contents inset-[0_68.54%_0.02%_0.33%]" data-node-id="123:2579" data-name="Group">
                          <div className="absolute contents inset-[0_68.54%_0.02%_0.33%]" data-node-id="123:2580" data-name="Clip path group">
                            <div className="absolute contents inset-[0_68.55%_0.05%_0.34%]" data-node-id="123:2583" data-name="Group">
                              <div className="absolute contents inset-[0_68.55%_0.05%_0.34%]" data-node-id="123:2584" data-name="Clip path group">
                                <div className="absolute inset-[-22%] mask-position-[201.686px_137.279px,_202.391px_137.279px,_201.686px_137.279px,_202.348px_137.279px,_202.391px_137.279px] mask-size-[283.076px_624px,_281.911px_623.703px,_283.076px_624px,_281.973px_623.896px,_281.911px_623.703px]" data-node-id="123:2587" style={{ maskImage: `url("${imgGroup149}"), url("${imgGroup150}"), url("${imgGroup151}"), url("${imgGroup152}"), url("${imgGroup153}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup154} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[0.41%_34.73%_0.52%_34.73%]" data-node-id="123:2589" data-name="Clip path group">
              <div className="absolute contents inset-[0.49%_34.76%_0.54%_34.75%]" data-node-id="123:2592" data-name="Group">
                <div className="absolute contents inset-[0.49%_34.76%_0.54%_34.75%]" data-node-id="123:2593" data-name="Clip path group">
                  <div className="absolute contents inset-[0.41%_34.73%]" data-node-id="123:2596" data-name="Group">
                    <div className="absolute contents inset-[0.41%_34.73%]" data-node-id="123:2597" data-name="Group">
                      <div className="absolute contents inset-[0.41%_34.73%]" data-node-id="123:2598" data-name="Clip path group">
                        <div className="absolute contents inset-[0.46%_34.75%_0.52%_34.74%]" data-node-id="123:2601" data-name="Group">
                          <div className="absolute contents inset-[0.46%_34.75%_0.52%_34.74%]" data-node-id="123:2602" data-name="Clip path group">
                            <div className="absolute contents inset-[0.49%_34.76%_0.54%_34.75%]" data-node-id="123:2605" data-name="Group">
                              <div className="absolute contents inset-[0.49%_34.76%_0.54%_34.75%]" data-node-id="123:2606" data-name="Clip path group">
                                <div className="absolute inset-[-22%] mask-position-[513.936px_139.869px,_514.112px_140.338px,_513.936px_139.869px,_514.032px_140.18px,_514.112px_140.338px] mask-size-[276.737px_618.141px,_276.324px_617.592px,_276.768px_618.822px,_276.484px_617.83px,_276.324px_617.592px]" data-node-id="123:2609" style={{ maskImage: `url("${imgGroup155}"), url("${imgGroup156}"), url("${imgGroup112}"), url("${imgGroup157}"), url("${imgGroup158}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup159} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[2.96%_36.29%_2.9%_36.33%]" data-node-id="123:2611" data-name="Clip path group">
              <div className="absolute contents inset-[3.01%_36.34%_2.94%_36.35%]" data-node-id="123:2614" data-name="Group">
                <div className="absolute contents inset-[3.01%_36.34%_2.94%_36.35%]" data-node-id="123:2615" data-name="Clip path group">
                  <div className="absolute contents inset-[2.9%_36.29%]" data-node-id="123:2618" data-name="Group">
                    <div className="absolute contents inset-[2.9%_36.29%]" data-node-id="123:2619" data-name="Group">
                      <div className="absolute contents inset-[2.9%_36.29%]" data-node-id="123:2620" data-name="Clip path group">
                        <div className="absolute contents inset-[2.99%_36.31%_2.9%_36.38%]" data-node-id="123:2623" data-name="Group">
                          <div className="absolute contents inset-[2.99%_36.31%_2.9%_36.38%]" data-node-id="123:2624" data-name="Clip path group">
                            <div className="absolute contents inset-[3.01%_36.34%_2.94%_36.35%]" data-node-id="123:2627" data-name="Group">
                              <div className="absolute contents inset-[3.01%_36.34%_2.94%_36.35%]" data-node-id="123:2628" data-name="Clip path group">
                                <div className="absolute contents inset-[2.86%_36.33%_2.8%_36.35%]" data-node-id="123:2631" data-name="Group">
                                  <div className="absolute contents inset-[2.86%_36.33%_2.8%_36.35%]" data-node-id="123:2632" data-name="Group">
                                    <div className="absolute inset-[2.86%_36.33%_2.8%_36.35%] mask-position-[-0.133px_0.637px,_-0.001px_0.961px,_-0.503px_0.287px,_0.286px_0.807px,_-0.001px_0.961px] mask-size-[248.012px_587.4px,_247.425px_586.871px,_248.381px_587.752px,_247.405px_587.232px,_247.425px_586.871px]" data-node-id="123:2633" style={{ maskImage: `url("${imgRectangle89}"), url("${imgRectangle84}"), url("${imgRectangle85}"), url("${imgRectangle90}"), url("${imgRectangle91}")` }} data-name="Rectangle">
                                      <div className="absolute inset-0 overflow-hidden pointer-events-none">
                                        <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle92} />
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[3.75%_48.04%_95.3%_47.69%]" data-node-id="123:2634" data-name="Clip path group">
              <div className="absolute contents inset-[3.82%_48.07%_95.35%_47.71%]" data-node-id="123:2637" data-name="Group">
                <div className="absolute contents inset-[3.82%_48.07%_95.35%_47.71%]" data-node-id="123:2638" data-name="Clip path group">
                  <div className="absolute contents inset-[3.73%_48.04%_95.3%_47.69%]" data-node-id="123:2641" data-name="Group">
                    <div className="absolute contents inset-[3.73%_48.04%_95.3%_47.69%]" data-node-id="123:2642" data-name="Group">
                      <div className="absolute contents inset-[3.73%_48.04%_95.3%_47.69%]" data-node-id="123:2643" data-name="Clip path group">
                        <div className="absolute contents inset-[3.82%_48.05%_95.32%_47.69%]" data-node-id="123:2646" data-name="Group">
                          <div className="absolute contents inset-[3.82%_48.05%_95.32%_47.69%]" data-node-id="123:2647" data-name="Clip path group">
                            <div className="absolute contents inset-[3.82%_48.07%_95.35%_47.71%]" data-node-id="123:2650" data-name="Group">
                              <div className="absolute contents inset-[3.82%_48.07%_95.35%_47.71%]" data-node-id="123:2651" data-name="Clip path group">
                                <div className="absolute inset-[-22%] mask-position-[631.425px_160.682px,_631.538px_161.123px,_631.425px_160.584px,_631.425px_161.104px,_631.538px_161.123px] mask-size-[38.637px_5.944px,_38.258px_5.195px,_38.637px_6.041px,_38.542px_5.385px,_38.258px_5.195px]" data-node-id="123:2654" style={{ maskImage: `url("${imgGroup116}"), url("${imgGroup160}"), url("${imgGroup118}"), url("${imgGroup161}"), url("${imgGroup162}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup163} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[3.6%_45.95%_95.07%_53.26%]" data-node-id="123:2656" data-name="Clip path group">
              <div className="absolute contents inset-[3.62%_45.96%_95.15%_53.27%]" data-node-id="123:2659" data-name="Group">
                <div className="absolute contents inset-[3.62%_45.96%_95.15%_53.27%]" data-node-id="123:2660" data-name="Clip path group">
                  <div className="absolute contents inset-[3.6%_45.95%_95.02%_53.26%]" data-node-id="123:2663" data-name="Group">
                    <div className="absolute contents inset-[3.6%_45.95%_95.02%_53.26%]" data-node-id="123:2664" data-name="Group">
                      <div className="absolute contents inset-[3.6%_45.95%_95.02%_53.26%]" data-node-id="123:2665" data-name="Clip path group">
                        <div className="absolute contents inset-[3.62%_45.95%_95.12%_53.26%]" data-node-id="123:2668" data-name="Group">
                          <div className="absolute contents inset-[3.62%_45.95%_95.12%_53.26%]" data-node-id="123:2669" data-name="Clip path group">
                            <div className="absolute contents inset-[3.62%_45.96%_95.15%_53.27%]" data-node-id="123:2672" data-name="Group">
                              <div className="absolute contents inset-[3.62%_45.96%_95.15%_53.27%]" data-node-id="123:2673" data-name="Clip path group">
                                <div className="absolute inset-[-22%] mask-position-[681.889px_159.719px,_681.945px_159.896px,_681.889px_159.719px,_681.889px_159.857px,_681.945px_159.898px] mask-size-[7.097px_8.352px,_6.983px_7.643px,_7.097px_8.631px,_7.097px_7.873px,_6.983px_7.643px]" data-node-id="123:2676" style={{ maskImage: `url("${imgGroup164}"), url("${imgGroup165}"), url("${imgGroup166}"), url("${imgGroup167}"), url("${imgGroup168}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup127} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[13.22%_65.54%_82.63%_34.1%]" data-node-id="123:2678" data-name="Clip path group">
              <div className="absolute contents inset-[13.23%_65.56%_82.66%_34.1%]" data-node-id="123:2681" data-name="Group">
                <div className="absolute contents inset-[13.23%_65.56%_82.66%_34.1%]" data-node-id="123:2682" data-name="Clip path group">
                  <div className="absolute contents inset-[13.14%_65.54%_82.57%_34.03%]" data-node-id="123:2685" data-name="Group">
                    <div className="absolute contents inset-[13.14%_65.54%_82.57%_34.03%]" data-node-id="123:2686" data-name="Group">
                      <div className="absolute contents inset-[13.14%_65.54%_82.57%_34.03%]" data-node-id="123:2687" data-name="Clip path group">
                        <div className="absolute contents inset-[13.22%_65.56%_82.64%_34.1%]" data-node-id="123:2690" data-name="Group">
                          <div className="absolute contents inset-[13.22%_65.56%_82.64%_34.1%]" data-node-id="123:2691" data-name="Clip path group">
                            <div className="absolute contents inset-[13.23%_65.56%_82.66%_34.1%]" data-node-id="123:2694" data-name="Group">
                              <div className="absolute contents inset-[13.23%_65.56%_82.66%_34.1%]" data-node-id="123:2695" data-name="Clip path group">
                                <div className="absolute inset-[0_34.11%_-0.07%_34.1%] mask-position-[0px_82.518px,_0px_82.527px,_-0.619px_81.992px,_0px_82.518px,_0px_82.527px] mask-size-[3.323px_25.865px,_3.071px_25.676px,_3.943px_26.756px,_3.136px_25.815px,_3.071px_25.676px]" data-node-id="123:2698" style={{ maskImage: `url("${imgGroup169}"), url("${imgGroup170}"), url("${imgGroup171}"), url("${imgGroup172}"), url("${imgGroup173}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup174} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[20.33%_65.54%_72.17%_34.1%]" data-node-id="123:2700" data-name="Clip path group">
              <div className="absolute contents inset-[20.4%_65.56%_72.18%_34.1%]" data-node-id="123:2703" data-name="Group">
                <div className="absolute contents inset-[20.4%_65.56%_72.18%_34.1%]" data-node-id="123:2704" data-name="Clip path group">
                  <div className="absolute contents inset-[20.33%_65.54%_72.06%_34.03%]" data-node-id="123:2707" data-name="Group">
                    <div className="absolute contents inset-[20.33%_65.54%_72.06%_34.03%]" data-node-id="123:2708" data-name="Group">
                      <div className="absolute contents inset-[20.33%_65.54%_72.06%_34.03%]" data-node-id="123:2709" data-name="Clip path group">
                        <div className="absolute contents inset-[20.38%_65.56%_72.17%_34.1%]" data-node-id="123:2712" data-name="Group">
                          <div className="absolute contents inset-[20.38%_65.56%_72.17%_34.1%]" data-node-id="123:2713" data-name="Clip path group">
                            <div className="absolute contents inset-[20.4%_65.56%_72.18%_34.1%]" data-node-id="123:2716" data-name="Group">
                              <div className="absolute contents inset-[20.4%_65.56%_72.18%_34.1%]" data-node-id="123:2717" data-name="Clip path group">
                                <div className="absolute inset-[0_34.11%_-0.07%_34.1%] mask-position-[0px_126.871px,_0px_127.309px,_-0.619px_126.871px,_0px_127.182px,_0px_127.311px] mask-size-[3.323px_46.785px,_3.071px_46.307px,_3.943px_47.469px,_3.136px_46.475px,_3.071px_46.307px]" data-node-id="123:2720" style={{ maskImage: `url("${imgGroup175}"), url("${imgGroup176}"), url("${imgGroup177}"), url("${imgGroup178}"), url("${imgGroup179}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup174} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[29.41%_65.54%_63.09%_34.1%]" data-node-id="123:2722" data-name="Clip path group">
              <div className="absolute contents inset-[29.44%_65.56%_63.11%_34.1%]" data-node-id="123:2725" data-name="Group">
                <div className="absolute contents inset-[29.44%_65.56%_63.11%_34.1%]" data-node-id="123:2726" data-name="Clip path group">
                  <div className="absolute contents inset-[29.32%_65.54%_63.07%_34.03%]" data-node-id="123:2729" data-name="Group">
                    <div className="absolute contents inset-[29.32%_65.54%_63.07%_34.03%]" data-node-id="123:2730" data-name="Group">
                      <div className="absolute contents inset-[29.32%_65.54%_63.07%_34.03%]" data-node-id="123:2731" data-name="Clip path group">
                        <div className="absolute contents inset-[29.41%_65.56%_63.09%_34.1%]" data-node-id="123:2734" data-name="Group">
                          <div className="absolute contents inset-[29.41%_65.56%_63.09%_34.1%]" data-node-id="123:2735" data-name="Clip path group">
                            <div className="absolute contents inset-[29.44%_65.56%_63.11%_34.1%]" data-node-id="123:2738" data-name="Group">
                              <div className="absolute contents inset-[29.44%_65.56%_63.11%_34.1%]" data-node-id="123:2739" data-name="Clip path group">
                                <div className="absolute inset-[0_34.11%_-0.07%_34.1%] mask-position-[0px_183.514px,_0px_183.705px,_-0.619px_182.973px,_0px_183.525px,_0px_183.703px] mask-size-[3.323px_46.801px,_3.071px_46.461px,_3.943px_47.469px,_3.136px_46.788px,_3.071px_46.461px]" data-node-id="123:2742" style={{ maskImage: `url("${imgGroup180}"), url("${imgGroup181}"), url("${imgGroup177}"), url("${imgGroup182}"), url("${imgGroup183}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup174} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[22.82%_34.11%_65.15%_65.54%]" data-node-id="123:2744" data-name="Clip path group">
              <div className="absolute contents inset-[22.85%_34.11%_65.22%_65.55%]" data-node-id="123:2747" data-name="Group">
                <div className="absolute contents inset-[22.85%_34.11%_65.22%_65.55%]" data-node-id="123:2748" data-name="Clip path group">
                  <div className="absolute contents inset-[22.82%_34.03%_65.15%_65.54%]" data-node-id="123:2751" data-name="Group">
                    <div className="absolute contents inset-[22.82%_34.03%_65.15%_65.54%]" data-node-id="123:2752" data-name="Group">
                      <div className="absolute contents inset-[22.82%_34.03%_65.15%_65.54%]" data-node-id="123:2753" data-name="Clip path group">
                        <div className="absolute contents inset-[22.84%_34.11%_65.21%_65.55%]" data-node-id="123:2756" data-name="Group">
                          <div className="absolute contents inset-[22.84%_34.11%_65.21%_65.55%]" data-node-id="123:2757" data-name="Clip path group">
                            <div className="absolute contents inset-[22.85%_34.11%_65.22%_65.55%]" data-node-id="123:2760" data-name="Group">
                              <div className="absolute contents inset-[22.85%_34.11%_65.22%_65.55%]" data-node-id="123:2761" data-name="Clip path group">
                                <div className="absolute inset-[0_34.11%_-0.07%_34.1%] mask-position-[284.822px_142.406px,_284.982px_142.592px,_284.822px_142.406px,_284.918px_142.512px,_284.982px_142.592px] mask-size-[3.231px_75.088px,_3.071px_74.43px,_3.943px_75.088px,_3.136px_74.568px,_3.071px_74.43px]" data-node-id="123:2764" style={{ maskImage: `url("${imgGroup184}"), url("${imgGroup144}"), url("${imgGroup145}"), url("${imgGroup185}"), url("${imgGroup186}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup148} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[0_34.38%]" data-node-id="123:2766" data-name="Clip path group">
              <div className="absolute contents inset-[0_34.45%_0.05%_34.44%]" data-node-id="123:2769" data-name="Group">
                <div className="absolute contents inset-[0_34.45%_0.05%_34.44%]" data-node-id="123:2770" data-name="Clip path group">
                  <div className="absolute contents inset-[0_34.38%]" data-node-id="123:2773" data-name="Group">
                    <div className="absolute contents inset-[0_34.38%]" data-node-id="123:2774" data-name="Group">
                      <div className="absolute contents inset-[0_34.38%]" data-node-id="123:2775" data-name="Clip path group">
                        <div className="absolute contents inset-[0_34.43%_0.02%_34.42%]" data-node-id="123:2778" data-name="Group">
                          <div className="absolute contents inset-[0_34.43%_0.02%_34.42%]" data-node-id="123:2779" data-name="Clip path group">
                            <div className="absolute contents inset-[0_34.45%_0.05%_34.44%]" data-node-id="123:2782" data-name="Group">
                              <div className="absolute contents inset-[0_34.45%_0.05%_34.44%]" data-node-id="123:2783" data-name="Clip path group">
                                <div className="absolute inset-[-22%] mask-position-[510.782px_137.279px,_511.318px_137.279px,_510.782px_137.279px,_511.192px_137.279px,_511.318px_137.279px] mask-size-[283.076px_624px,_281.911px_623.703px,_283.076px_624px,_282.161px_623.896px,_281.911px_623.703px]" data-node-id="123:2786" style={{ maskImage: `url("${imgGroup149}"), url("${imgGroup187}"), url("${imgGroup151}"), url("${imgGroup188}"), url("${imgGroup189}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup190} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[0.41%_0.65%_0.52%_68.8%]" data-node-id="123:2788" data-name="Clip path group">
              <div className="absolute contents inset-[0.49%_0.68%_0.54%_68.82%]" data-node-id="123:2791" data-name="Group">
                <div className="absolute contents inset-[0.49%_0.68%_0.54%_68.82%]" data-node-id="123:2792" data-name="Clip path group">
                  <div className="absolute contents inset-[0.41%_0.61%_0.41%_68.76%]" data-node-id="123:2795" data-name="Group">
                    <div className="absolute contents inset-[0.41%_0.61%_0.41%_68.76%]" data-node-id="123:2796" data-name="Group">
                      <div className="absolute contents inset-[0.41%_0.61%_0.41%_68.76%]" data-node-id="123:2797" data-name="Clip path group">
                        <div className="absolute contents inset-[0.46%_0.66%_0.52%_68.8%]" data-node-id="123:2800" data-name="Group">
                          <div className="absolute contents inset-[0.46%_0.66%_0.52%_68.8%]" data-node-id="123:2801" data-name="Clip path group">
                            <div className="absolute contents inset-[0.49%_0.68%_0.54%_68.82%]" data-node-id="123:2804" data-name="Group">
                              <div className="absolute contents inset-[0.49%_0.68%_0.54%_68.82%]" data-node-id="123:2805" data-name="Clip path group">
                                <div className="absolute inset-[-22%] mask-position-[822.626px_139.869px,_822.863px_140.338px,_822.244px_139.869px,_822.685px_140.18px,_822.863px_140.338px] mask-size-[276.802px_618.141px,_276.324px_617.592px,_277.556px_618.822px,_276.675px_617.83px,_276.324px_617.592px]" data-node-id="123:2808" style={{ maskImage: `url("${imgGroup191}"), url("${imgGroup192}"), url("${imgGroup193}"), url("${imgGroup194}"), url("${imgGroup195}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup159} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[2.96%_2.26%_2.9%_70.41%]" data-node-id="123:2810" data-name="Clip path group">
              <div className="absolute contents inset-[3.01%_2.26%_2.94%_70.43%]" data-node-id="123:2813" data-name="Group">
                <div className="absolute contents inset-[3.01%_2.26%_2.94%_70.43%]" data-node-id="123:2814" data-name="Clip path group">
                  <div className="absolute contents inset-[2.9%_2.26%_2.9%_70.41%]" data-node-id="123:2817" data-name="Group">
                    <div className="absolute contents inset-[2.9%_2.26%_2.9%_70.41%]" data-node-id="123:2818" data-name="Group">
                      <div className="absolute contents inset-[2.9%_2.26%_2.9%_70.41%]" data-node-id="123:2819" data-name="Clip path group">
                        <div className="absolute contents inset-[3.04%_2.26%_2.9%_70.41%]" data-node-id="123:2822" data-name="Group">
                          <div className="absolute contents inset-[3.04%_2.26%_2.9%_70.41%]" data-node-id="123:2823" data-name="Clip path group">
                            <div className="absolute contents inset-[3.01%_2.26%_2.94%_70.43%]" data-node-id="123:2826" data-name="Group">
                              <div className="absolute contents inset-[3.01%_2.26%_2.94%_70.43%]" data-node-id="123:2827" data-name="Clip path group">
                                <div className="absolute contents inset-[3.01%_2.25%_-64.07%_70.43%]" data-node-id="123:2830" data-name="Group">
                                  <div className="absolute contents inset-[3.01%_2.25%_-64.07%_70.43%]" data-node-id="123:2831" data-name="Group">
                                    <div className="absolute inset-[3.01%_2.25%_-64.07%_70.43%] mask-position-[-0.131px_-0.324px,_-0.001px_0px,_-0.158px_-0.674px,_-0.128px_0.189px,_-0.001px_0px] mask-size-[247.565px_587.4px,_247.425px_586.871px,_247.593px_587.752px,_247.562px_586.889px,_247.425px_586.871px]" data-node-id="123:2832" style={{ maskImage: `url("${imgRectangle93}"), url("${imgRectangle84}"), url("${imgRectangle94}"), url("${imgRectangle95}"), url("${imgRectangle96}")` }} data-name="Rectangle">
                                      <div className="absolute inset-0 overflow-hidden pointer-events-none">
                                        <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle97} />
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[3.75%_13.94%_95.3%_81.72%]" data-node-id="123:2833" data-name="Clip path group">
              <div className="absolute contents inset-[3.82%_13.99%_95.35%_81.78%]" data-node-id="123:2836" data-name="Group">
                <div className="absolute contents inset-[3.82%_13.99%_95.35%_81.78%]" data-node-id="123:2837" data-name="Clip path group">
                  <div className="absolute contents inset-[3.73%_13.93%_95.3%_81.72%]" data-node-id="123:2840" data-name="Group">
                    <div className="absolute contents inset-[3.73%_13.93%_95.3%_81.72%]" data-node-id="123:2841" data-name="Group">
                      <div className="absolute contents inset-[3.73%_13.93%_95.3%_81.72%]" data-node-id="123:2842" data-name="Clip path group">
                        <div className="absolute contents inset-[3.82%_13.98%_95.32%_81.78%]" data-node-id="123:2845" data-name="Group">
                          <div className="absolute contents inset-[3.82%_13.98%_95.32%_81.78%]" data-node-id="123:2846" data-name="Clip path group">
                            <div className="absolute contents inset-[3.82%_13.99%_95.35%_81.78%]" data-node-id="123:2849" data-name="Group">
                              <div className="absolute contents inset-[3.82%_13.99%_95.35%_81.78%]" data-node-id="123:2850" data-name="Clip path group">
                                <div className="absolute inset-[-22%] mask-position-[939.733px_160.682px,_940.29px_161.123px,_939.733px_160.584px,_940.207px_161.104px,_940.29px_161.123px] mask-size-[39.296px_5.944px,_38.258px_5.195px,_39.426px_6.041px,_38.415px_5.385px,_38.258px_5.195px]" data-node-id="123:2853" style={{ maskImage: `url("${imgGroup196}"), url("${imgGroup117}"), url("${imgGroup197}"), url("${imgGroup198}"), url("${imgGroup199}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup163} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[3.6%_11.84%_95.07%_87.3%]" data-node-id="123:2855" data-name="Clip path group">
              <div className="absolute contents inset-[3.62%_11.88%_95.15%_87.35%]" data-node-id="123:2858" data-name="Group">
                <div className="absolute contents inset-[3.62%_11.88%_95.15%_87.35%]" data-node-id="123:2859" data-name="Clip path group">
                  <div className="absolute contents inset-[3.6%_11.84%_95.02%_87.29%]" data-node-id="123:2862" data-name="Group">
                    <div className="absolute contents inset-[3.6%_11.84%_95.02%_87.29%]" data-node-id="123:2863" data-name="Group">
                      <div className="absolute contents inset-[3.6%_11.84%_95.02%_87.29%]" data-node-id="123:2864" data-name="Clip path group">
                        <div className="absolute contents inset-[3.62%_11.87%_95.12%_87.33%]" data-node-id="123:2867" data-name="Group">
                          <div className="absolute contents inset-[3.62%_11.87%_95.12%_87.33%]" data-node-id="123:2868" data-name="Clip path group">
                            <div className="absolute contents inset-[3.62%_11.88%_95.15%_87.35%]" data-node-id="123:2871" data-name="Group">
                              <div className="absolute contents inset-[3.62%_11.88%_95.15%_87.35%]" data-node-id="123:2872" data-name="Clip path group">
                                <div className="absolute inset-[-22%] mask-position-[990.281px_159.719px,_990.696px_159.896px,_990.197px_159.719px,_990.545px_159.857px,_990.696px_159.898px] mask-size-[7.802px_8.352px,_6.983px_7.643px,_7.885px_8.631px,_7.189px_7.873px,_6.983px_7.643px]" data-node-id="123:2875" style={{ maskImage: `url("${imgGroup200}"), url("${imgGroup165}"), url("${imgGroup124}"), url("${imgGroup201}"), url("${imgGroup202}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup127} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[13.22%_31.45%_82.63%_68.18%]" data-node-id="123:2877" data-name="Clip path group">
              <div className="absolute contents inset-[13.23%_31.48%_82.66%_68.18%]" data-node-id="123:2880" data-name="Group">
                <div className="absolute contents inset-[13.23%_31.48%_82.66%_68.18%]" data-node-id="123:2881" data-name="Clip path group">
                  <div className="absolute contents inset-[13.14%_31.42%_82.57%_68.15%]" data-node-id="123:2884" data-name="Group">
                    <div className="absolute contents inset-[13.14%_31.42%_82.57%_68.15%]" data-node-id="123:2885" data-name="Group">
                      <div className="absolute contents inset-[13.14%_31.42%_82.57%_68.15%]" data-node-id="123:2886" data-name="Clip path group">
                        <div className="absolute contents inset-[13.22%_31.47%_82.64%_68.18%]" data-node-id="123:2889" data-name="Group">
                          <div className="absolute contents inset-[13.22%_31.47%_82.64%_68.18%]" data-node-id="123:2890" data-name="Clip path group">
                            <div className="absolute contents inset-[13.23%_31.48%_82.66%_68.18%]" data-node-id="123:2893" data-name="Group">
                              <div className="absolute contents inset-[13.23%_31.48%_82.66%_68.18%]" data-node-id="123:2894" data-name="Clip path group">
                                <div className="absolute inset-[0_0.03%_-0.07%_68.18%] mask-position-[0px_82.518px,_0px_82.527px,_-0.274px_81.992px,_0px_82.518px,_0px_82.527px] mask-size-[3.376px_25.865px,_3.071px_25.676px,_3.943px_26.756px,_3.228px_25.815px,_3.071px_25.676px]" data-node-id="123:2897" style={{ maskImage: `url("${imgGroup203}"), url("${imgGroup170}"), url("${imgGroup171}"), url("${imgGroup204}"), url("${imgGroup205}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup206} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[20.33%_31.45%_72.17%_68.18%]" data-node-id="123:2899" data-name="Clip path group">
              <div className="absolute contents inset-[20.4%_31.48%_72.18%_68.18%]" data-node-id="123:2902" data-name="Group">
                <div className="absolute contents inset-[20.4%_31.48%_72.18%_68.18%]" data-node-id="123:2903" data-name="Clip path group">
                  <div className="absolute contents inset-[20.33%_31.42%_72.06%_68.15%]" data-node-id="123:2906" data-name="Group">
                    <div className="absolute contents inset-[20.33%_31.42%_72.06%_68.15%]" data-node-id="123:2907" data-name="Group">
                      <div className="absolute contents inset-[20.33%_31.42%_72.06%_68.15%]" data-node-id="123:2908" data-name="Clip path group">
                        <div className="absolute contents inset-[20.38%_31.47%_72.17%_68.18%]" data-node-id="123:2911" data-name="Group">
                          <div className="absolute contents inset-[20.38%_31.47%_72.17%_68.18%]" data-node-id="123:2912" data-name="Clip path group">
                            <div className="absolute contents inset-[20.4%_31.48%_72.18%_68.18%]" data-node-id="123:2915" data-name="Group">
                              <div className="absolute contents inset-[20.4%_31.48%_72.18%_68.18%]" data-node-id="123:2916" data-name="Clip path group">
                                <div className="absolute inset-[0_0.03%_-0.07%_68.18%] mask-position-[0px_126.871px,_0px_127.309px,_-0.274px_126.871px,_0px_127.182px,_0px_127.311px] mask-size-[3.376px_46.785px,_3.071px_46.307px,_3.943px_47.469px,_3.228px_46.475px,_3.071px_46.307px]" data-node-id="123:2919" style={{ maskImage: `url("${imgGroup207}"), url("${imgGroup176}"), url("${imgGroup177}"), url("${imgGroup208}"), url("${imgGroup209}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup206} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[29.41%_31.45%_63.09%_68.18%]" data-node-id="123:2921" data-name="Clip path group">
              <div className="absolute contents inset-[29.44%_31.48%_63.11%_68.18%]" data-node-id="123:2924" data-name="Group">
                <div className="absolute contents inset-[29.44%_31.48%_63.11%_68.18%]" data-node-id="123:2925" data-name="Clip path group">
                  <div className="absolute contents inset-[29.32%_31.42%_63.07%_68.15%]" data-node-id="123:2928" data-name="Group">
                    <div className="absolute contents inset-[29.32%_31.42%_63.07%_68.15%]" data-node-id="123:2929" data-name="Group">
                      <div className="absolute contents inset-[29.32%_31.42%_63.07%_68.15%]" data-node-id="123:2930" data-name="Clip path group">
                        <div className="absolute contents inset-[29.41%_31.47%_63.09%_68.18%]" data-node-id="123:2933" data-name="Group">
                          <div className="absolute contents inset-[29.41%_31.47%_63.09%_68.18%]" data-node-id="123:2934" data-name="Clip path group">
                            <div className="absolute contents inset-[29.44%_31.48%_63.11%_68.18%]" data-node-id="123:2937" data-name="Group">
                              <div className="absolute contents inset-[29.44%_31.48%_63.11%_68.18%]" data-node-id="123:2938" data-name="Clip path group">
                                <div className="absolute inset-[0_0.03%_-0.07%_68.18%] mask-position-[0px_183.514px,_0px_183.705px,_-0.274px_182.973px,_0px_183.525px,_0px_183.703px] mask-size-[3.376px_46.801px,_3.071px_46.461px,_3.943px_47.469px,_3.228px_46.788px,_3.071px_46.461px]" data-node-id="123:2941" style={{ maskImage: `url("${imgGroup210}"), url("${imgGroup181}"), url("${imgGroup177}"), url("${imgGroup211}"), url("${imgGroup212}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup206} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[22.82%_0.03%_65.15%_99.6%]" data-node-id="123:2943" data-name="Clip path group">
              <div className="absolute contents inset-[22.85%_0.03%_65.22%_99.63%]" data-node-id="123:2946" data-name="Group">
                <div className="absolute contents inset-[22.85%_0.03%_65.22%_99.63%]" data-node-id="123:2947" data-name="Clip path group">
                  <div className="absolute contents inset-[22.82%_0_65.15%_99.56%]" data-node-id="123:2950" data-name="Group">
                    <div className="absolute contents inset-[22.82%_0_65.15%_99.56%]" data-node-id="123:2951" data-name="Group">
                      <div className="absolute contents inset-[22.82%_0_65.15%_99.56%]" data-node-id="123:2952" data-name="Clip path group">
                        <div className="absolute contents inset-[22.84%_0.03%_65.21%_99.61%]" data-node-id="123:2955" data-name="Group">
                          <div className="absolute contents inset-[22.84%_0.03%_65.21%_99.61%]" data-node-id="123:2956" data-name="Clip path group">
                            <div className="absolute contents inset-[22.85%_0.03%_65.22%_99.63%]" data-node-id="123:2959" data-name="Group">
                              <div className="absolute contents inset-[22.85%_0.03%_65.22%_99.63%]" data-node-id="123:2960" data-name="Clip path group">
                                <div className="absolute inset-[0_0.03%_-0.07%_68.18%] mask-position-[284.677px_142.406px,_284.982px_142.592px,_284.379px_142.406px,_284.819px_142.512px,_284.982px_142.592px] mask-size-[3.376px_75.088px,_3.071px_74.43px,_3.943px_75.088px,_3.234px_74.568px,_3.071px_74.43px]" data-node-id="123:2963" style={{ maskImage: `url("${imgGroup143}"), url("${imgGroup144}"), url("${imgGroup145}"), url("${imgGroup213}"), url("${imgGroup214}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup215} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[0_0.35%_0_68.49%]" data-node-id="123:2965" data-name="Clip path group">
              <div className="absolute contents inset-[0_0.37%_0.05%_68.52%]" data-node-id="123:2968" data-name="Group">
                <div className="absolute contents inset-[0_0.37%_0.05%_68.52%]" data-node-id="123:2969" data-name="Clip path group">
                  <div className="absolute contents inset-[0_0.35%_0_68.49%]" data-node-id="123:2972" data-name="Group">
                    <div className="absolute contents inset-[0_0.35%_0_68.49%]" data-node-id="123:2973" data-name="Group">
                      <div className="absolute contents inset-[0_0.35%_0_68.49%]" data-node-id="123:2974" data-name="Clip path group">
                        <div className="absolute contents inset-[0_0.37%_0.02%_68.51%]" data-node-id="123:2977" data-name="Group">
                          <div className="absolute contents inset-[0_0.37%_0.02%_68.51%]" data-node-id="123:2978" data-name="Clip path group">
                            <div className="absolute contents inset-[0_0.37%_0.05%_68.52%]" data-node-id="123:2981" data-name="Group">
                              <div className="absolute contents inset-[0_0.37%_0.05%_68.52%]" data-node-id="123:2982" data-name="Clip path group">
                                <div className="absolute inset-[-22%] mask-position-[819.879px_137.279px,_820.07px_137.279px,_819.879px_137.279px,_820.036px_137.279px,_820.07px_137.279px] mask-size-[282.287px_624px,_281.911px_623.703px,_282.287px_624px,_281.973px_623.896px,_281.911px_623.703px]" data-node-id="123:2985" style={{ maskImage: `url("${imgGroup216}"), url("${imgGroup217}"), url("${imgGroup218}"), url("${imgGroup219}"), url("${imgGroup220}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup190} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute h-[628px] left-[831px] overflow-clip top-[734px] w-[658px]" data-node-id="123:2987" data-name="Vermelho Verde e Azul Moderno Lançamentos Banner (2) 1">
            <div className="absolute contents inset-[0.43%_52.75%_0.56%_0.94%]" data-node-id="123:2988" data-name="Clip path group">
              <div className="absolute contents inset-[0.52%_52.79%_0.57%_0.98%]" data-node-id="123:2991" data-name="Group">
                <div className="absolute contents inset-[0.52%_52.79%_0.57%_0.98%]" data-node-id="123:2992" data-name="Clip path group">
                  <div className="absolute contents inset-[0.41%_52.74%_0.55%_0.92%]" data-node-id="123:2995" data-name="Group">
                    <div className="absolute contents inset-[0.41%_52.74%_0.55%_0.92%]" data-node-id="123:2996" data-name="Group">
                      <div className="absolute contents inset-[0.41%_52.74%_0.55%_0.92%]" data-node-id="123:2997" data-name="Clip path group">
                        <div className="absolute contents inset-[0.5%_52.76%_0.56%_0.95%]" data-node-id="123:3000" data-name="Group">
                          <div className="absolute contents inset-[0.5%_52.76%_0.56%_0.95%]" data-node-id="123:3001" data-name="Clip path group">
                            <div className="absolute contents inset-[0.52%_52.79%_0.57%_0.98%]" data-node-id="123:3004" data-name="Group">
                              <div className="absolute contents inset-[0.52%_52.79%_0.57%_0.98%]" data-node-id="123:3005" data-name="Clip path group">
                                <div className="absolute inset-[-22%] mask-position-[150.952px_140.844px,_151.217px_141.441px,_150.84px_140.766px,_151.01px_141.285px,_151.217px_141.441px] mask-size-[304.732px_621.818px,_304.206px_621.139px,_304.895px_621.92px,_304.59px_621.377px,_304.206px_621.139px]" data-node-id="123:3008" style={{ maskImage: `url("${imgGroup221}"), url("${imgGroup222}"), url("${imgGroup223}"), url("${imgGroup224}"), url("${imgGroup225}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup226} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[3.04%_55.12%_2.92%_3.39%]" data-node-id="123:3010" data-name="Clip path group">
              <div className="absolute contents inset-[3.04%_55.19%_2.97%_3.41%]" data-node-id="123:3013" data-name="Group">
                <div className="absolute contents inset-[3.04%_55.19%_2.97%_3.41%]" data-node-id="123:3014" data-name="Clip path group">
                  <div className="absolute contents inset-[3.04%_55.12%_2.9%_3.3%]" data-node-id="123:3017" data-name="Group">
                    <div className="absolute contents inset-[3.04%_55.12%_2.9%_3.3%]" data-node-id="123:3018" data-name="Group">
                      <div className="absolute contents inset-[3.04%_55.12%_2.9%_3.3%]" data-node-id="123:3019" data-name="Clip path group">
                        <div className="absolute contents inset-[3.04%_55.17%_2.94%_3.43%]" data-node-id="123:3022" data-name="Group">
                          <div className="absolute contents inset-[3.04%_55.17%_2.94%_3.43%]" data-node-id="123:3023" data-name="Clip path group">
                            <div className="absolute contents inset-[3.04%_55.19%_2.97%_3.41%]" data-node-id="123:3026" data-name="Group">
                              <div className="absolute contents inset-[3.04%_55.19%_2.97%_3.41%]" data-node-id="123:3027" data-name="Clip path group">
                                <div className="absolute contents inset-[3.04%_55.17%_-63.2%_3.41%]" data-node-id="123:3030" data-name="Group">
                                  <div className="absolute contents inset-[3.04%_55.17%_-63.2%_3.41%]" data-node-id="123:3031" data-name="Group">
                                    <div className="absolute inset-[3.04%_55.17%_-63.2%_3.41%] mask-position-[-0.146px_-0.004px,_-0.001px_0px,_-0.727px_-0.004px,_0.142px_-0.004px,_0px_0px] mask-size-[273.044px_590.531px,_272.39px_590.246px,_273.624px_590.65px,_272.423px_590.453px,_272.39px_590.246px]" data-node-id="123:3032" style={{ maskImage: `url("${imgRectangle98}"), url("${imgRectangle99}"), url("${imgRectangle100}"), url("${imgRectangle101}"), url("${imgRectangle102}")` }} data-name="Rectangle">
                                      <div className="absolute inset-0 overflow-hidden pointer-events-none">
                                        <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle103} />
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[3.78%_72.94%_95.3%_20.59%]" data-node-id="123:3033" data-name="Clip path group">
              <div className="absolute contents inset-[3.85%_72.97%_95.32%_20.63%]" data-node-id="123:3036" data-name="Group">
                <div className="absolute contents inset-[3.85%_72.97%_95.32%_20.63%]" data-node-id="123:3037" data-name="Clip path group">
                  <div className="absolute contents inset-[3.73%_72.94%_95.3%_20.59%]" data-node-id="123:3040" data-name="Group">
                    <div className="absolute contents inset-[3.73%_72.94%_95.3%_20.59%]" data-node-id="123:3041" data-name="Group">
                      <div className="absolute contents inset-[3.73%_72.94%_95.3%_20.59%]" data-node-id="123:3042" data-name="Clip path group">
                        <div className="absolute contents inset-[3.85%_72.96%_95.3%_20.61%]" data-node-id="123:3045" data-name="Group">
                          <div className="absolute contents inset-[3.85%_72.96%_95.3%_20.61%]" data-node-id="123:3046" data-name="Clip path group">
                            <div className="absolute contents inset-[3.85%_72.97%_95.32%_20.63%]" data-node-id="123:3049" data-name="Group">
                              <div className="absolute contents inset-[3.85%_72.97%_95.32%_20.63%]" data-node-id="123:3050" data-name="Clip path group">
                                <div className="absolute inset-[-22%] mask-position-[280.269px_161.9px,_280.493px_162.346px,_280.269px_161.613px,_280.388px_162.326px,_280.493px_162.346px] mask-size-[42.564px_5.792px,_42.119px_5.225px,_42.564px_6.08px,_42.292px_5.368px,_42.119px_5.225px]" data-node-id="123:3053" style={{ maskImage: `url("${imgGroup227}"), url("${imgGroup228}"), url("${imgGroup229}"), url("${imgGroup230}"), url("${imgGroup231}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup232} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[3.6%_69.77%_95.04%_29.04%]" data-node-id="123:3055" data-name="Clip path group">
              <div className="absolute contents inset-[3.66%_69.77%_95.12%_29.06%]" data-node-id="123:3058" data-name="Group">
                <div className="absolute contents inset-[3.66%_69.77%_95.12%_29.06%]" data-node-id="123:3059" data-name="Clip path group">
                  <div className="absolute contents inset-[3.6%_69.77%_95.02%_29.04%]" data-node-id="123:3062" data-name="Group">
                    <div className="absolute contents inset-[3.6%_69.77%_95.02%_29.04%]" data-node-id="123:3063" data-name="Group">
                      <div className="absolute contents inset-[3.6%_69.77%_95.02%_29.04%]" data-node-id="123:3064" data-name="Clip path group">
                        <div className="absolute contents inset-[3.65%_69.77%_95.09%_29.04%]" data-node-id="123:3067" data-name="Group">
                          <div className="absolute contents inset-[3.65%_69.77%_95.09%_29.04%]" data-node-id="123:3068" data-name="Clip path group">
                            <div className="absolute contents inset-[3.66%_69.77%_95.12%_29.06%]" data-node-id="123:3071" data-name="Group">
                              <div className="absolute contents inset-[3.66%_69.77%_95.12%_29.06%]" data-node-id="123:3072" data-name="Clip path group">
                                <div className="absolute inset-[-22%] mask-position-[335.862px_160.744px,_335.984px_161.117px,_335.862px_160.744px,_335.862px_161.076px,_335.984px_161.117px] mask-size-[7.818px_8.592px,_7.686px_7.686px,_7.818px_8.686px,_7.818px_7.916px,_7.686px_7.686px]" data-node-id="123:3075" style={{ maskImage: `url("${imgGroup233}"), url("${imgGroup234}"), url("${imgGroup235}"), url("${imgGroup236}"), url("${imgGroup237}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup238} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[13.25%_99.47%_82.61%_0]" data-node-id="123:3077" data-name="Clip path group">
              <div className="absolute contents inset-[13.25%_99.49%_82.64%_0]" data-node-id="123:3080" data-name="Group">
                <div className="absolute contents inset-[13.25%_99.49%_82.64%_0]" data-node-id="123:3081" data-name="Clip path group">
                  <div className="absolute contents inset-[13.14%_99.47%_82.57%_0]" data-node-id="123:3084" data-name="Group">
                    <div className="absolute contents inset-[13.14%_99.47%_82.57%_0]" data-node-id="123:3085" data-name="Group">
                      <div className="absolute contents inset-[13.14%_99.47%_82.57%_0]" data-node-id="123:3086" data-name="Clip path group">
                        <div className="absolute contents inset-[13.25%_99.47%_82.62%_0]" data-node-id="123:3089" data-name="Group">
                          <div className="absolute contents inset-[13.25%_99.47%_82.62%_0]" data-node-id="123:3090" data-name="Clip path group">
                            <div className="absolute contents inset-[13.25%_99.49%_82.64%_0]" data-node-id="123:3093" data-name="Group">
                              <div className="absolute contents inset-[13.25%_99.49%_82.64%_0]" data-node-id="123:3094" data-name="Clip path group">
                                <div className="absolute inset-[-22%] mask-position-[144.76px_221.359px,_144.76px_221.369px,_144.76px_220.678px,_144.76px_221.359px,_144.76px_221.369px] mask-size-[3.475px_26.011px,_3.383px_25.824px,_3.475px_26.927px,_3.475px_25.963px,_3.383px_25.824px]" data-node-id="123:3097" style={{ maskImage: `url("${imgGroup239}"), url("${imgGroup240}"), url("${imgGroup241}"), url("${imgGroup242}"), url("${imgGroup243}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup244} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[20.35%_99.47%_72.16%_0]" data-node-id="123:3099" data-name="Clip path group">
              <div className="absolute contents inset-[20.42%_99.49%_72.16%_0]" data-node-id="123:3102" data-name="Group">
                <div className="absolute contents inset-[20.42%_99.49%_72.16%_0]" data-node-id="123:3103" data-name="Clip path group">
                  <div className="absolute contents inset-[20.33%_99.47%_72.06%_0]" data-node-id="123:3106" data-name="Group">
                    <div className="absolute contents inset-[20.33%_99.47%_72.06%_0]" data-node-id="123:3107" data-name="Group">
                      <div className="absolute contents inset-[20.33%_99.47%_72.06%_0]" data-node-id="123:3108" data-name="Clip path group">
                        <div className="absolute contents inset-[20.4%_99.47%_72.16%_0]" data-node-id="123:3111" data-name="Group">
                          <div className="absolute contents inset-[20.4%_99.47%_72.16%_0]" data-node-id="123:3112" data-name="Clip path group">
                            <div className="absolute contents inset-[20.42%_99.49%_72.16%_0]" data-node-id="123:3115" data-name="Group">
                              <div className="absolute contents inset-[20.42%_99.49%_72.16%_0]" data-node-id="123:3116" data-name="Clip path group">
                                <div className="absolute inset-[-22%] mask-position-[144.76px_265.949px,_144.76px_266.408px,_144.76px_265.846px,_144.76px_266.279px,_144.76px_266.408px] mask-size-[3.475px_47.071px,_3.383px_46.572px,_3.475px_47.773px,_3.475px_46.742px,_3.383px_46.572px]" data-node-id="123:3119" style={{ maskImage: `url("${imgGroup245}"), url("${imgGroup246}"), url("${imgGroup247}"), url("${imgGroup248}"), url("${imgGroup249}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup244} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[29.42%_99.47%_63.08%_0]" data-node-id="123:3121" data-name="Clip path group">
              <div className="absolute contents inset-[29.45%_99.49%_63.11%_0]" data-node-id="123:3124" data-name="Group">
                <div className="absolute contents inset-[29.45%_99.49%_63.11%_0]" data-node-id="123:3125" data-name="Clip path group">
                  <div className="absolute contents inset-[29.32%_99.47%_63.07%_0]" data-node-id="123:3128" data-name="Group">
                    <div className="absolute contents inset-[29.32%_99.47%_63.07%_0]" data-node-id="123:3129" data-name="Group">
                      <div className="absolute contents inset-[29.32%_99.47%_63.07%_0]" data-node-id="123:3130" data-name="Clip path group">
                        <div className="absolute contents inset-[29.42%_99.47%_63.08%_0]" data-node-id="123:3133" data-name="Group">
                          <div className="absolute contents inset-[29.42%_99.47%_63.08%_0]" data-node-id="123:3134" data-name="Clip path group">
                            <div className="absolute contents inset-[29.45%_99.49%_63.11%_0]" data-node-id="123:3137" data-name="Group">
                              <div className="absolute contents inset-[29.45%_99.49%_63.11%_0]" data-node-id="123:3138" data-name="Clip path group">
                                <div className="absolute inset-[-22%] mask-position-[144.76px_322.932px,_144.76px_323.125px,_144.76px_322.305px,_144.76px_322.945px,_144.76px_323.125px] mask-size-[3.475px_47.071px,_3.383px_46.729px,_3.475px_47.773px,_3.475px_47.057px,_3.383px_46.729px]" data-node-id="123:3141" style={{ maskImage: `url("${imgGroup245}"), url("${imgGroup250}"), url("${imgGroup247}"), url("${imgGroup251}"), url("${imgGroup252}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup244} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[22.82%_51.81%_65.15%_47.66%]" data-node-id="123:3143" data-name="Clip path group">
              <div className="absolute contents inset-[22.87%_51.81%_65.21%_47.68%]" data-node-id="123:3146" data-name="Group">
                <div className="absolute contents inset-[22.87%_51.81%_65.21%_47.68%]" data-node-id="123:3147" data-name="Clip path group">
                  <div className="absolute contents inset-[22.82%_51.68%_65.15%_47.66%]" data-node-id="123:3150" data-name="Group">
                    <div className="absolute contents inset-[22.82%_51.68%_65.15%_47.66%]" data-node-id="123:3151" data-name="Group">
                      <div className="absolute contents inset-[22.82%_51.68%_65.15%_47.66%]" data-node-id="123:3152" data-name="Clip path group">
                        <div className="absolute contents inset-[22.86%_51.81%_65.2%_47.66%]" data-node-id="123:3155" data-name="Group">
                          <div className="absolute contents inset-[22.86%_51.81%_65.2%_47.66%]" data-node-id="123:3156" data-name="Clip path group">
                            <div className="absolute contents inset-[22.87%_51.81%_65.21%_47.68%]" data-node-id="123:3159" data-name="Group">
                              <div className="absolute contents inset-[22.87%_51.81%_65.21%_47.68%]" data-node-id="123:3160" data-name="Clip path group">
                                <div className="absolute inset-[0.03%_51.81%_-0.04%_0] mask-position-[313.582px_143.111px,_313.738px_143.41px,_313.582px_143.111px,_313.582px_143.328px,_313.738px_143.41px] mask-size-[3.536px_75.568px,_3.38px_74.856px,_4.343px_75.568px,_3.536px_74.998px,_3.38px_74.856px]" data-node-id="123:3163" style={{ maskImage: `url("${imgGroup253}"), url("${imgGroup254}"), url("${imgGroup255}"), url("${imgGroup256}"), url("${imgGroup257}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup258} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[0.03%_52.21%_0.03%_0.4%]" data-node-id="123:3165" data-name="Clip path group">
              <div className="absolute contents inset-[0.03%_52.32%_0.08%_0.51%]" data-node-id="123:3168" data-name="Group">
                <div className="absolute contents inset-[0.03%_52.32%_0.08%_0.51%]" data-node-id="123:3169" data-name="Clip path group">
                  <div className="absolute contents inset-[0_52.21%_0_0.4%]" data-node-id="123:3172" data-name="Group">
                    <div className="absolute contents inset-[0_52.21%_0_0.4%]" data-node-id="123:3173" data-name="Group">
                      <div className="absolute contents inset-[0_52.21%_0_0.4%]" data-node-id="123:3174" data-name="Clip path group">
                        <div className="absolute contents inset-[0.03%_52.32%_0.05%_0.51%]" data-node-id="123:3177" data-name="Group">
                          <div className="absolute contents inset-[0.03%_52.32%_0.05%_0.51%]" data-node-id="123:3178" data-name="Clip path group">
                            <div className="absolute contents inset-[0.03%_52.32%_0.08%_0.51%]" data-node-id="123:3181" data-name="Group">
                              <div className="absolute contents inset-[0.03%_52.32%_0.08%_0.51%]" data-node-id="123:3182" data-name="Clip path group">
                                <div className="absolute inset-[0.03%_51.81%_-0.04%_0] mask-position-[2.606px_0px,_3.383px_0px,_2.606px_-0.207px,_3.332px_0px,_3.383px_0px] mask-size-[311.844px_627.586px,_310.355px_627.287px,_311.844px_628px,_310.426px_627.481px,_310.355px_627.287px]" data-node-id="123:3185" style={{ maskImage: `url("${imgGroup259}"), url("${imgGroup260}"), url("${imgGroup261}"), url("${imgGroup262}"), url("${imgGroup263}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup264} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[0.43%_1.06%_0.56%_52.63%]" data-node-id="123:3187" data-name="Clip path group">
              <div className="absolute contents inset-[0.52%_1.1%_0.57%_52.67%]" data-node-id="123:3190" data-name="Group">
                <div className="absolute contents inset-[0.52%_1.1%_0.57%_52.67%]" data-node-id="123:3191" data-name="Clip path group">
                  <div className="absolute contents inset-[0.41%_0.99%_0.55%_52.54%]" data-node-id="123:3194" data-name="Group">
                    <div className="absolute contents inset-[0.41%_0.99%_0.55%_52.54%]" data-node-id="123:3195" data-name="Group">
                      <div className="absolute contents inset-[0.41%_0.99%_0.55%_52.54%]" data-node-id="123:3196" data-name="Clip path group">
                        <div className="absolute contents inset-[0.5%_1.09%_0.56%_52.65%]" data-node-id="123:3199" data-name="Group">
                          <div className="absolute contents inset-[0.5%_1.09%_0.56%_52.65%]" data-node-id="123:3200" data-name="Clip path group">
                            <div className="absolute contents inset-[0.52%_1.1%_0.57%_52.67%]" data-node-id="123:3203" data-name="Group">
                              <div className="absolute contents inset-[0.52%_1.1%_0.57%_52.67%]" data-node-id="123:3204" data-name="Clip path group">
                                <div className="absolute inset-[-22%] mask-position-[491.052px_140.844px,_491.313px_141.441px,_490.482px_140.766px,_491.225px_141.285px,_491.313px_141.441px] mask-size-[304.732px_621.818px,_304.206px_621.139px,_305.764px_621.92px,_304.383px_621.377px,_304.206px_621.139px]" data-node-id="123:3207" style={{ maskImage: `url("${imgGroup221}"), url("${imgGroup265}"), url("${imgGroup266}"), url("${imgGroup267}"), url("${imgGroup268}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup269} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[3.04%_3.5%_2.92%_55.08%]" data-node-id="123:3209" data-name="Clip path group">
              <div className="absolute contents inset-[3.04%_3.51%_2.97%_55.1%]" data-node-id="123:3212" data-name="Group">
                <div className="absolute contents inset-[3.04%_3.51%_2.97%_55.1%]" data-node-id="123:3213" data-name="Clip path group">
                  <div className="absolute contents inset-[3.04%_3.5%_2.9%_55.05%]" data-node-id="123:3216" data-name="Group">
                    <div className="absolute contents inset-[3.04%_3.5%_2.9%_55.05%]" data-node-id="123:3217" data-name="Group">
                      <div className="absolute contents inset-[3.04%_3.5%_2.9%_55.05%]" data-node-id="123:3218" data-name="Clip path group">
                        <div className="absolute contents inset-[3.04%_3.5%_2.94%_55.09%]" data-node-id="123:3221" data-name="Group">
                          <div className="absolute contents inset-[3.04%_3.5%_2.94%_55.09%]" data-node-id="123:3222" data-name="Clip path group">
                            <div className="absolute contents inset-[3.04%_3.51%_2.97%_55.1%]" data-node-id="123:3225" data-name="Group">
                              <div className="absolute contents inset-[3.04%_3.51%_2.97%_55.1%]" data-node-id="123:3226" data-name="Clip path group">
                                <div className="absolute contents inset-[2.89%_3.49%_2.83%_55.1%]" data-node-id="123:3229" data-name="Group">
                                  <div className="absolute contents inset-[2.89%_3.49%_2.83%_55.1%]" data-node-id="123:3230" data-name="Group">
                                    <div className="absolute inset-[2.89%_3.49%_2.83%_55.1%] mask-position-[-0.145px_0.963px,_0.001px_0.967px,_-0.315px_0.963px,_-0.033px_0.963px,_0.001px_0.967px] mask-size-[272.585px_590.531px,_272.387px_590.246px,_272.755px_590.65px,_272.474px_590.453px,_272.387px_590.246px]" data-node-id="123:3231" style={{ maskImage: `url("${imgRectangle104}"), url("${imgRectangle105}"), url("${imgRectangle106}"), url("${imgRectangle107}"), url("${imgRectangle108}")` }} data-name="Rectangle">
                                      <div className="absolute inset-0 overflow-hidden pointer-events-none">
                                        <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle109} />
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[3.78%_21.2%_95.3%_72.21%]" data-node-id="123:3232" data-name="Clip path group">
              <div className="absolute contents inset-[3.85%_21.28%_95.32%_72.31%]" data-node-id="123:3235" data-name="Group">
                <div className="absolute contents inset-[3.85%_21.28%_95.32%_72.31%]" data-node-id="123:3236" data-name="Clip path group">
                  <div className="absolute contents inset-[3.73%_21.19%_95.3%_72.21%]" data-node-id="123:3239" data-name="Group">
                    <div className="absolute contents inset-[3.73%_21.19%_95.3%_72.21%]" data-node-id="123:3240" data-name="Group">
                      <div className="absolute contents inset-[3.73%_21.19%_95.3%_72.21%]" data-node-id="123:3241" data-name="Clip path group">
                        <div className="absolute contents inset-[3.85%_21.26%_95.3%_72.28%]" data-node-id="123:3244" data-name="Group">
                          <div className="absolute contents inset-[3.85%_21.26%_95.3%_72.28%]" data-node-id="123:3245" data-name="Clip path group">
                            <div className="absolute contents inset-[3.85%_21.28%_95.32%_72.31%]" data-node-id="123:3248" data-name="Group">
                              <div className="absolute contents inset-[3.85%_21.28%_95.32%_72.31%]" data-node-id="123:3249" data-name="Clip path group">
                                <div className="absolute inset-[-22%] mask-position-[619.91px_161.9px,_620.589px_162.346px,_619.91px_161.613px,_620.395px_162.326px,_620.589px_162.346px] mask-size-[43.327px_5.792px,_42.119px_5.225px,_43.432px_6.08px,_42.499px_5.368px,_42.119px_5.225px]" data-node-id="123:3252" style={{ maskImage: `url("${imgGroup270}"), url("${imgGroup271}"), url("${imgGroup272}"), url("${imgGroup273}"), url("${imgGroup274}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup232} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[3.6%_18.02%_95.04%_80.68%]" data-node-id="123:3254" data-name="Clip path group">
              <div className="absolute contents inset-[3.66%_18.08%_95.12%_80.75%]" data-node-id="123:3257" data-name="Group">
                <div className="absolute contents inset-[3.66%_18.08%_95.12%_80.75%]" data-node-id="123:3258" data-name="Clip path group">
                  <div className="absolute contents inset-[3.6%_18.02%_95.02%_80.66%]" data-node-id="123:3261" data-name="Group">
                    <div className="absolute contents inset-[3.6%_18.02%_95.02%_80.66%]" data-node-id="123:3262" data-name="Group">
                      <div className="absolute contents inset-[3.6%_18.02%_95.02%_80.66%]" data-node-id="123:3263" data-name="Clip path group">
                        <div className="absolute contents inset-[3.65%_18.06%_95.09%_80.74%]" data-node-id="123:3266" data-name="Group">
                          <div className="absolute contents inset-[3.65%_18.06%_95.09%_80.74%]" data-node-id="123:3267" data-name="Clip path group">
                            <div className="absolute contents inset-[3.66%_18.08%_95.12%_80.75%]" data-node-id="123:3270" data-name="Group">
                              <div className="absolute contents inset-[3.66%_18.08%_95.12%_80.75%]" data-node-id="123:3271" data-name="Clip path group">
                                <div className="absolute inset-[-22%] mask-position-[675.625px_160.744px,_676.083px_161.117px,_675.503px_160.744px,_676.022px_161.076px,_676.083px_161.117px] mask-size-[8.564px_8.592px,_7.686px_7.686px,_8.687px_8.686px,_7.916px_7.916px,_7.686px_7.686px]" data-node-id="123:3274" style={{ maskImage: `url("${imgGroup275}"), url("${imgGroup234}"), url("${imgGroup276}"), url("${imgGroup277}"), url("${imgGroup278}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup238} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[13.25%_47.75%_82.61%_51.69%]" data-node-id="123:3276" data-name="Clip path group">
              <div className="absolute contents inset-[13.25%_47.8%_82.64%_51.69%]" data-node-id="123:3279" data-name="Group">
                <div className="absolute contents inset-[13.25%_47.8%_82.64%_51.69%]" data-node-id="123:3280" data-name="Clip path group">
                  <div className="absolute contents inset-[13.14%_47.72%_82.57%_51.62%]" data-node-id="123:3283" data-name="Group">
                    <div className="absolute contents inset-[13.14%_47.72%_82.57%_51.62%]" data-node-id="123:3284" data-name="Group">
                      <div className="absolute contents inset-[13.14%_47.72%_82.57%_51.62%]" data-node-id="123:3285" data-name="Clip path group">
                        <div className="absolute contents inset-[13.25%_47.79%_82.62%_51.69%]" data-node-id="123:3288" data-name="Group">
                          <div className="absolute contents inset-[13.25%_47.79%_82.62%_51.69%]" data-node-id="123:3289" data-name="Clip path group">
                            <div className="absolute contents inset-[13.25%_47.8%_82.64%_51.69%]" data-node-id="123:3292" data-name="Group">
                              <div className="absolute contents inset-[13.25%_47.8%_82.64%_51.69%]" data-node-id="123:3293" data-name="Clip path group">
                                <div className="absolute inset-[0.03%_0.12%_-0.04%_51.69%] mask-position-[0px_82.992px,_0px_83.002px,_-0.458px_82.311px,_0px_82.992px,_0px_83.002px] mask-size-[3.716px_26.011px,_3.38px_25.824px,_4.343px_26.927px,_3.451px_25.963px,_3.38px_25.824px]" data-node-id="123:3296" style={{ maskImage: `url("${imgGroup279}"), url("${imgGroup280}"), url("${imgGroup281}"), url("${imgGroup282}"), url("${imgGroup283}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup284} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[20.35%_47.75%_72.16%_51.69%]" data-node-id="123:3298" data-name="Clip path group">
              <div className="absolute contents inset-[20.42%_47.8%_72.16%_51.69%]" data-node-id="123:3301" data-name="Group">
                <div className="absolute contents inset-[20.42%_47.8%_72.16%_51.69%]" data-node-id="123:3302" data-name="Clip path group">
                  <div className="absolute contents inset-[20.33%_47.72%_72.06%_51.62%]" data-node-id="123:3305" data-name="Group">
                    <div className="absolute contents inset-[20.33%_47.72%_72.06%_51.62%]" data-node-id="123:3306" data-name="Group">
                      <div className="absolute contents inset-[20.33%_47.72%_72.06%_51.62%]" data-node-id="123:3307" data-name="Clip path group">
                        <div className="absolute contents inset-[20.4%_47.79%_72.16%_51.69%]" data-node-id="123:3310" data-name="Group">
                          <div className="absolute contents inset-[20.4%_47.79%_72.16%_51.69%]" data-node-id="123:3311" data-name="Clip path group">
                            <div className="absolute contents inset-[20.42%_47.8%_72.16%_51.69%]" data-node-id="123:3314" data-name="Group">
                              <div className="absolute contents inset-[20.42%_47.8%_72.16%_51.69%]" data-node-id="123:3315" data-name="Clip path group">
                                <div className="absolute inset-[0.03%_0.12%_-0.04%_51.69%] mask-position-[0px_127.582px,_0px_128.041px,_-0.458px_127.479px,_0px_127.912px,_0px_128.041px] mask-size-[3.716px_47.071px,_3.38px_46.572px,_4.343px_47.773px,_3.451px_46.742px,_3.38px_46.572px]" data-node-id="123:3318" style={{ maskImage: `url("${imgGroup285}"), url("${imgGroup286}"), url("${imgGroup287}"), url("${imgGroup288}"), url("${imgGroup289}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup284} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[29.42%_47.75%_63.08%_51.69%]" data-node-id="123:3320" data-name="Clip path group">
              <div className="absolute contents inset-[29.45%_47.8%_63.11%_51.69%]" data-node-id="123:3323" data-name="Group">
                <div className="absolute contents inset-[29.45%_47.8%_63.11%_51.69%]" data-node-id="123:3324" data-name="Clip path group">
                  <div className="absolute contents inset-[29.32%_47.72%_63.07%_51.62%]" data-node-id="123:3327" data-name="Group">
                    <div className="absolute contents inset-[29.32%_47.72%_63.07%_51.62%]" data-node-id="123:3328" data-name="Group">
                      <div className="absolute contents inset-[29.32%_47.72%_63.07%_51.62%]" data-node-id="123:3329" data-name="Clip path group">
                        <div className="absolute contents inset-[29.42%_47.79%_63.08%_51.69%]" data-node-id="123:3332" data-name="Group">
                          <div className="absolute contents inset-[29.42%_47.79%_63.08%_51.69%]" data-node-id="123:3333" data-name="Clip path group">
                            <div className="absolute contents inset-[29.45%_47.8%_63.11%_51.69%]" data-node-id="123:3336" data-name="Group">
                              <div className="absolute contents inset-[29.45%_47.8%_63.11%_51.69%]" data-node-id="123:3337" data-name="Clip path group">
                                <div className="absolute inset-[0.03%_0.12%_-0.04%_51.69%] mask-position-[0px_184.564px,_0px_184.758px,_-0.458px_183.938px,_0px_184.578px,_0px_184.758px] mask-size-[3.716px_47.071px,_3.38px_46.729px,_4.343px_47.773px,_3.451px_47.057px,_3.38px_46.729px]" data-node-id="123:3340" style={{ maskImage: `url("${imgGroup285}"), url("${imgGroup290}"), url("${imgGroup287}"), url("${imgGroup291}"), url("${imgGroup292}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup284} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[22.82%_0.12%_65.15%_99.32%]" data-node-id="123:3342" data-name="Clip path group">
              <div className="absolute contents inset-[22.87%_0.12%_65.21%_99.37%]" data-node-id="123:3345" data-name="Group">
                <div className="absolute contents inset-[22.87%_0.12%_65.21%_99.37%]" data-node-id="123:3346" data-name="Clip path group">
                  <div className="absolute contents inset-[22.82%_0.07%_65.15%_99.27%]" data-node-id="123:3349" data-name="Group">
                    <div className="absolute contents inset-[22.82%_0.07%_65.15%_99.27%]" data-node-id="123:3350" data-name="Group">
                      <div className="absolute contents inset-[22.82%_0.07%_65.15%_99.27%]" data-node-id="123:3351" data-name="Clip path group">
                        <div className="absolute contents inset-[22.86%_0.12%_65.2%_99.36%]" data-node-id="123:3354" data-name="Group">
                          <div className="absolute contents inset-[22.86%_0.12%_65.2%_99.36%]" data-node-id="123:3355" data-name="Clip path group">
                            <div className="absolute contents inset-[22.87%_0.12%_65.21%_99.37%]" data-node-id="123:3358" data-name="Group">
                              <div className="absolute contents inset-[22.87%_0.12%_65.21%_99.37%]" data-node-id="123:3359" data-name="Clip path group">
                                <div className="absolute inset-[0.03%_0.12%_-0.04%_51.69%] mask-position-[313.402px_143.111px,_313.734px_143.41px,_313.123px_143.111px,_313.666px_143.328px,_313.734px_143.41px] mask-size-[3.716px_75.568px,_3.383px_74.856px,_4.343px_75.568px,_3.451px_74.998px,_3.383px_74.856px]" data-node-id="123:3362" style={{ maskImage: `url("${imgGroup293}"), url("${imgGroup294}"), url("${imgGroup255}"), url("${imgGroup295}"), url("${imgGroup296}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup297} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents inset-[0.03%_0.59%_0.03%_52.15%]" data-node-id="123:3364" data-name="Clip path group">
              <div className="absolute contents inset-[0.03%_0.63%_0.08%_52.2%]" data-node-id="123:3367" data-name="Group">
                <div className="absolute contents inset-[0.03%_0.63%_0.08%_52.2%]" data-node-id="123:3368" data-name="Clip path group">
                  <div className="absolute contents inset-[0_0.59%_0_52.15%]" data-node-id="123:3371" data-name="Group">
                    <div className="absolute contents inset-[0_0.59%_0_52.15%]" data-node-id="123:3372" data-name="Group">
                      <div className="absolute contents inset-[0_0.59%_0_52.15%]" data-node-id="123:3373" data-name="Clip path group">
                        <div className="absolute contents inset-[0.03%_0.61%_0.05%_52.18%]" data-node-id="123:3376" data-name="Group">
                          <div className="absolute contents inset-[0.03%_0.61%_0.05%_52.18%]" data-node-id="123:3377" data-name="Clip path group">
                            <div className="absolute contents inset-[0.03%_0.63%_0.08%_52.2%]" data-node-id="123:3380" data-name="Group">
                              <div className="absolute contents inset-[0.03%_0.63%_0.08%_52.2%]" data-node-id="123:3381" data-name="Clip path group">
                                <div className="absolute inset-[0.03%_0.12%_-0.04%_51.69%] mask-position-[3.017px_0px,_3.38px_0px,_3.017px_-0.207px,_3.241px_0px,_3.38px_0px] mask-size-[310.976px_627.586px,_310.355px_627.287px,_310.976px_628px,_310.633px_627.481px,_310.355px_627.287px]" data-node-id="123:3384" style={{ maskImage: `url("${imgGroup298}"), url("${imgGroup299}"), url("${imgGroup300}"), url("${imgGroup301}"), url("${imgGroup302}")` }} data-name="Group">
                                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup303} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bg-[#223956] h-[112px] left-0 overflow-clip top-0 w-[1440px]" data-node-id="123:3386">
          <div className="absolute bg-[#f7f6d8] h-[107px] left-[608px] rounded-tl-[20px] rounded-tr-[20px] top-[20px] w-[773px]" data-node-id="123:3387" />
          <div className="[word-break:break-word] absolute content-stretch flex gap-[50px] h-[60px] items-center justify-center leading-[normal] left-[55px] not-italic right-[47px] text-[35px] top-[37px] whitespace-nowrap" data-node-id="123:3388">
            <p className="font-['Poppins:Medium'] relative shrink-0 text-[#faf2c7] tracking-[1.05px]" data-node-id="123:3389">
              Design para Redes Sociais
            </p>
            <p className="font-['Poppins:ExtraBold'] relative shrink-0 text-[#223956]" data-node-id="123:3390">{`UI/UX & Desenvolvimento de Aplicações`}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame20Design() {
  return (
    <div className="content-stretch flex flex-col items-start relative size-full" data-node-id="123:542">
      <div className="bg-[#4c050d] content-stretch flex flex-col h-[19318px] items-start overflow-x-clip overflow-y-auto relative shrink-0 w-full" data-node-id="123:543" data-name="Desktop - 1">
        <div className="absolute h-[19318px] left-0 top-0 w-[1440px]" data-node-id="123:544">
          <div className="absolute h-[1024px] left-0 top-0 w-[1440px]" data-node-id="123:545" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 1024' preserveAspectRatio='none'><g transform='matrix(4.4087e-15 51.2 -72 3.1351e-15 720 512)'><foreignObject x='-190' y='-190' width='380' height='380'><div xmlns='http://www.w3.org/1999/xhtml' style='background-image: conic-gradient(from 90deg, rgb(193, 72, 86) -20.364%, rgb(164, 55, 68) -13.912%, rgb(135, 38, 49) -7.46%, rgb(105, 22, 31) -1.008%, rgb(76, 5, 13) 5.4439%, rgb(127, 3, 17) 39.7%, rgb(179, 0, 20) 73.956%, rgb(182, 18, 37) 75.376%, rgb(186, 36, 53) 76.796%, rgb(193, 72, 86) 79.636%, rgb(164, 55, 68) 86.088%, rgb(135, 38, 49) 92.54%, rgb(105, 22, 31) 98.992%, rgb(76, 5, 13) 105.44%); opacity:1; height: 100%; width: 100%;'></div></foreignObject></g></svg>\")" }} />
          <div className="absolute bg-[#f7f6d8] h-[1382px] left-0 overflow-clip top-[1024px] w-[1440px]" data-node-id="123:546" data-name="Desktop - 2">
            <div className="absolute bg-[#f7f6d8] h-[1544px] left-0 top-0 w-[1450px]" data-node-id="123:547" />
            <div className="absolute contents left-[58px] top-[212px]" data-node-id="123:548">
              <div className="absolute h-[344px] left-[439px] top-[212px] w-[328px]" data-node-id="123:549">
                <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector1} />
              </div>
              <div className="absolute h-[344px] left-[58px] top-[641px] w-[328px]" data-node-id="123:550">
                <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector1} />
              </div>
              <div className="absolute contents left-[221.1px] top-[233.96px]" data-node-id="123:551" data-name="Mask group">
                <div className="absolute h-[644px] left-[214px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[7.104px_31.96px] mask-size-[437.21px_614.886px] top-[202px] w-[483px]" data-node-id="123:553" style={{ maskImage: `url("${imgImage12}")` }} data-name="image 12">
                  <img loading="lazy" decoding="async" alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage13} />
                </div>
              </div>
              <div className="absolute contents left-[314.92px] top-[778.57px]" data-node-id="123:554">
                <div className="absolute bg-[#e3f2ff] h-[85.266px] left-[319.41px] top-[787.54px] w-[240.09px]" data-node-id="123:555" />
                <div className="absolute bg-[#b7d9fe] h-[87.509px] left-[559.5px] top-[787.54px] w-[4.488px]" data-node-id="123:556" />
                <div className="absolute flex h-[89.753px] items-center justify-center left-[317.16px] top-[783.05px] w-[4.488px]" data-node-id="123:557">
                  <div className="flex-none rotate-180">
                    <div className="bg-[#b7d9fe] h-[89.753px] relative w-[4.488px]" />
                  </div>
                </div>
                <div className="absolute left-[557.25px] size-[8.975px] top-[872.81px]" data-node-id="123:558">
                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
                </div>
                <div className="absolute flex items-center justify-center left-[314.92px] size-[8.975px] top-[778.57px]" data-node-id="123:559">
                  <div className="flex-none rotate-180">
                    <div className="relative size-[8.975px]">
                      <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse4} />
                    </div>
                  </div>
                </div>
                <p className="[word-break:break-word] absolute font-['Poppins:ExtraBold'] h-[98.729px] leading-[normal] left-[362.04px] not-italic text-[#223956] text-[60px] top-[780.81px] tracking-[1.8px] w-[189.604px]" data-node-id="123:560">
                  Olá!
                </p>
                <div className="[word-break:break-word] absolute font-['Poppins:Medium'] h-[76.29px] leading-[0] left-[392.33px] not-italic text-[#223956] text-[30px] top-[872.81px] tracking-[0.9px] w-[157.068px] whitespace-pre-wrap" data-node-id="123:561">
                  <p className="leading-[35px] mb-0">{`Aqui é a `}</p>
                  <p className="leading-[35px]">Vitória</p>
                </div>
                <p className="[word-break:break-word] absolute font-['Times_New_Roman:Italic'] h-[20.194px] leading-[normal] left-[392.33px] lowercase not-italic text-[#223956] text-[18px] top-[945.73px] tracking-[0.54px] w-[159.312px]" data-node-id="123:562">
                  Seja bem-vindo!
                </p>
              </div>
            </div>
            <div className="absolute h-[641px] left-[734px] top-[697px] w-[682px]" data-node-id="123:563" data-name="experiencia">
              <div className="absolute h-[641px] left-0 top-0 w-[695px]" data-node-id="123:564">
                <div className="absolute inset-[-0.99%_-0.92%_-1.02%_-0.92%]">
                  <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgRectangle110} />
                </div>
              </div>
              <div className="[word-break:break-word] absolute capitalize content-stretch flex flex-col font-['Poppins:Regular'] gap-[12px] items-start leading-[0] left-[75px] not-italic text-[#f7f6d8] text-[18px] top-[113px] tracking-[0.54px] w-[556px]" data-node-id="123:565">
                <ul className="block relative shrink-0 w-full" data-node-id="123:566">
                  <li className="list-disc ms-[27px]">
                    <span className="leading-[27px]">Participante – Foundation 2022.2, Apple Developer Academy | AGO 2O22 - DEZ 2022</span>
                  </li>
                </ul>
                <ul className="block relative shrink-0 w-full" data-node-id="123:567">
                  <li className="list-disc ms-[27px]">
                    <span className="leading-[27px]">Bolsista em desenvolvimento em python – Polo de Inovação IFCE | MAR 2023 - JAN 2024</span>
                  </li>
                </ul>
                <ul className="block relative shrink-0 w-full" data-node-id="123:568">
                  <li className="list-disc ms-[27px]">
                    <span className="leading-[27px]">Designer, Social Media e Gestora de Comunidades – UBUN3 Fortaleza | oUT 2024 - FEV 2026</span>
                  </li>
                </ul>
                <ul className="block relative shrink-0 w-full" data-node-id="123:569">
                  <li className="list-disc ms-[27px]">
                    <span className="leading-[27px]">Bolsista em Desenvolvimento de Sistemas – Instituto CENTEC | ABRIL 2025 - DEZ 2025</span>
                  </li>
                </ul>
                <ul className="block relative shrink-0 w-full" data-node-id="123:570">
                  <li className="list-disc ms-[27px] whitespace-pre-wrap">
                    <span className="leading-[27px]">{`Diretora Geral Discente - Formigra  (Formação em Interfaces Gráficas - UFC) | AGO 2025 - JAN 2026`}</span>
                  </li>
                </ul>
                <ul className="block relative shrink-0 w-full" data-node-id="123:571">
                  <li className="list-disc ms-[27px]">
                    <span className="leading-[27px]">Diretora Acadêmica discente e Desenvolvedora em Sistemas Embarcados – Laboratório de Computação Física (UFC Campus Pici) | aGO 2025 - JUNHO 2026</span>
                  </li>
                </ul>
                <ul className="block relative shrink-0 w-full" data-node-id="123:572">
                  <li className="list-disc ms-[27px]">
                    <span className="leading-[27px]">Bolsista em Design UI/UX – CEnPE (Centro de Excelência em Políticas Educacionais / UFC) | OUT 2025-MAIO 2026</span>
                  </li>
                </ul>
              </div>
              <p className="[word-break:break-word] absolute font-['Poppins:ExtraBold_Italic'] h-[34px] italic leading-[normal] left-[89px] text-[#f7f6d8] text-[30px] top-[47px] tracking-[0.9px] uppercase w-[503px]" data-node-id="123:573">
                experiência PROFISSIONAL
              </p>
              <div className="absolute h-[26px] left-[51px] top-[55px] w-[24px]" data-node-id="123:574">
                <div className="absolute inset-[0_1.56%_0_0.65%]">
                  <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgVector4} />
                </div>
              </div>
            </div>
            <div className="absolute contents left-[870px] top-[61px]" data-node-id="123:576" data-name="formacao">
              <div className="absolute contents left-[870px] top-[61px]" data-node-id="123:577" data-name="formação">
                <div className="absolute h-[436px] left-[870px] top-[61px] w-[521px]" data-node-id="123:578">
                  <div className="absolute inset-[-1.49%_-1.19%_-1.5%_-1.19%]">
                    <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgRectangle111} />
                  </div>
                </div>
                <p className="[word-break:break-word] absolute font-['Poppins:ExtraBold_Italic'] h-[34px] italic leading-[normal] left-[947px] text-[#f7f6d8] text-[30px] top-[101px] tracking-[0.9px] uppercase w-[405px]" data-node-id="123:579">
                  FORMAÇÃO ACADÊMICA
                </p>
                <div className="[word-break:break-word] absolute capitalize font-['Poppins:Light'] h-[232px] leading-[0] left-[922px] not-italic text-[#f7f6d8] text-[0px] top-[165px] tracking-[0.54px] w-[386px]" data-node-id="123:580">
                  <ul className="mb-0">
                    <li className="leading-[normal] list-disc ms-[calc(var(--list-marker-font-size,0)*1.5*1)] text-[18px]">
                      <span className="[word-break:break-word] font-['Poppins:Medium'] not-italic">{`ENSINO MÉDIO TÉCNICO INTEGRADO EM INFORMÁTICA - `}</span>
                      {`Instituto Federal de Educação, Ciência e Tecnologia do Ceará (Campus Fortaleza) `}
                      <span className="[word-break:break-word] font-['Poppins:SemiBold'] not-italic">| 2021.1 - 2023.2</span>
                    </li>
                  </ul>
                  <p className="leading-[normal] mb-0 text-[18px] whitespace-pre-wrap">​</p>
                  <ul>
                    <li className="leading-[normal] list-disc ms-[calc(var(--list-marker-font-size,0)*1.5*1)] text-[18px]">
                      <span className="[word-break:break-word] font-['Poppins:Medium'] not-italic">{`BACHAREL EM SISTEMAS E MÍDIAS DIGITAIS - `}</span>
                      {`Universidade Federal do Ceará (Campus do Pici) `}
                      <span className="[word-break:break-word] font-['Poppins:SemiBold'] not-italic">| 2024.1 - 2027.2</span>
                    </li>
                  </ul>
                </div>
                <div className="absolute h-[26px] left-[909px] top-[109px] w-[24px]" data-node-id="123:581">
                  <div className="absolute inset-[0_1.56%_0_0.65%]">
                    <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgVector4} />
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute bg-[#56020c] content-stretch flex flex-col h-[61px] items-center justify-center left-0 px-[10px] py-[13px] top-0 w-[1440px]" data-node-id="123:582">
              <div className="h-[35px] relative shrink-0 w-[1419px]" data-node-id="123:583">
                <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame7} />
              </div>
            </div>
          </div>
          <div className="absolute bg-[#223956] content-stretch flex flex-col h-[61px] items-center justify-center left-0 px-[10px] py-[13px] top-[2406px] w-[1440px]" data-node-id="123:629">
            <div className="h-[35px] relative shrink-0 w-[1419px]" data-node-id="123:630">
              <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame7} />
            </div>
          </div>
          <div className="absolute bg-[#e3f2ff] h-[1024px] left-0 overflow-clip top-[2467px] w-[1440px]" data-node-id="123:676" data-name="Desktop - 3">
            <div className="absolute bg-[#e3f2ff] h-[1024px] left-0 top-0 w-[1440px]" data-node-id="123:677" />
            <div className="absolute h-[588px] left-[36px] top-[40px] w-[536px]" data-node-id="123:678" data-name="skills" />
            <div className="absolute h-[319px] left-[922px] top-[206px] w-[592px]" data-node-id="123:679" data-name="interesses">
              <div className="absolute h-[319px] left-0 top-0 w-[592px]" data-node-id="123:680">
                <div className="absolute inset-[-2.06%_-1.11%_-1.99%_-1.08%]">
                  <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgRectangle112} />
                </div>
              </div>
              <p className="[word-break:break-word] absolute font-['Poppins:ExtraBold_Italic'] h-[34px] italic leading-[normal] left-[108px] text-[#223956] text-[30px] top-[33px] tracking-[0.9px] uppercase w-[252px]" data-node-id="123:681">
                SOFT SKILLS
              </p>
              <div className="absolute h-[26px] left-[70px] top-[41px] w-[24px]" data-node-id="123:682">
                <div className="absolute inset-[0_1.56%_0_0.65%]">
                  <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgVector6} />
                </div>
              </div>
            </div>
            <div className="absolute h-[325px] left-[79px] top-[763px] w-[531px]" data-node-id="123:683" data-name="contatos">
              <div className="absolute flex h-[391px] items-center justify-center left-0 top-0 w-[531px]" data-node-id="123:684">
                <div className="flex-none rotate-180">
                  <div className="h-[391px] relative w-[531px]">
                    <div className="absolute inset-[-1.65%_-1.21%_-1.69%_-1.18%]">
                      <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgRectangle113} />
                    </div>
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] absolute font-['Poppins:ExtraBold_Italic'] h-[34px] italic leading-[normal] left-[85px] text-[#223956] text-[30px] top-[33px] tracking-[0.9px] uppercase w-[274px]" data-node-id="123:685">
                contatos
              </p>
              <div className="absolute left-[44px] size-[26px] top-[41px]" data-node-id="123:686">
                <div className="absolute inset-[0_1.57%_0_0.62%]">
                  <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgVector7} />
                </div>
              </div>
            </div>
            <div className="absolute h-[218px] left-[866px] top-[764px] w-[488px]" data-node-id="123:687" data-name="idiomas">
              <div className="absolute flex h-[391px] items-center justify-center left-0 top-0 w-[488px]" data-node-id="123:688">
                <div className="-scale-y-100 flex-none">
                  <div className="h-[391px] relative w-[488px]">
                    <div className="absolute inset-[-1.64%_-1.29%_-1.63%_-1.33%]">
                      <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgRectangle114} />
                    </div>
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] absolute font-['Poppins:ExtraBold_Italic'] h-[34px] italic leading-[normal] left-[102px] text-[#223956] text-[30px] top-[32px] tracking-[0.9px] uppercase w-[252px]" data-node-id="123:689">
                idiomas
              </p>
              <div className="absolute h-[26px] left-[64px] top-[40px] w-[24px]" data-node-id="123:690">
                <div className="absolute inset-[0_1.56%_0_0.65%]">
                  <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgVector6} />
                </div>
              </div>
            </div>
            <div className="absolute contents left-[610px] top-[398px]" data-node-id="123:691" data-name="ilustracaoImg">
              <p className="[word-break:break-word] absolute font-['Times_New_Roman:Italic'] h-[17px] leading-[normal] left-[660px] lowercase not-italic text-[#223956] text-[20px] top-[618px] tracking-[0.6px] w-[120px]" data-node-id="123:692">
                essa sou eu.
              </p>
              <div className="absolute h-[213px] left-[610px] top-[398px] w-[220px]" data-node-id="123:693" data-name="eu">
                <div className="absolute inset-[-2.07%_-2.06%_-2.04%_-1.98%]">
                  <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgEu} />
                </div>
              </div>
            </div>
            <div className="absolute contents left-[36px] top-[40px]" data-node-id="123:734" data-name="skillsImg">
              <div className="absolute flex h-[459px] items-center justify-center left-[36px] top-[40px] w-[519px]" data-node-id="123:735">
                <div className="-scale-y-100 flex-none rotate-180">
                  <div className="h-[459px] relative w-[519px]">
                    <div className="absolute inset-[-1.38%_-1.24%_-1.42%_-1.25%]">
                      <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgRectangle115} />
                    </div>
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] absolute font-['Poppins:ExtraBold_Italic'] h-[26.541px] italic leading-[normal] left-[110px] text-[#223956] text-[30px] top-[56.39px] tracking-[0.9px] uppercase w-[252px]" data-node-id="123:736">
                SKILLS
              </p>
              <div className="absolute h-[20.296px] left-[72px] top-[62.64px] w-[24px]" data-node-id="123:737">
                <div className="absolute inset-[0_1.66%_0_1.07%]">
                  <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgVector5} />
                </div>
              </div>
              <div className="[word-break:break-word] absolute capitalize content-stretch flex flex-col font-['Poppins:Regular'] gap-[15px] h-[266.969px] items-start leading-[0] left-[72px] not-italic text-[#223956] text-[18px] top-[111.82px] tracking-[0.54px] w-[423px]" data-node-id="123:738">
                <p className="h-[81px] relative shrink-0 w-full" data-node-id="123:739">
                  <span className="font-['Poppins:SemiBold'] leading-[27px]">{`Design & Product: `}</span>
                  <span className="leading-[27px]">{`Figma • Adobe CC • UX Research • Prototipagem • Branding & Identidade Visual • Design System`}</span>
                </p>
                <p className="h-[54px] relative shrink-0 w-full" data-node-id="123:740">
                  <span className="font-['Poppins:SemiBold'] leading-[27px]">{`Frontend & Mobile:`}</span>
                  <span className="leading-[27px]">{` JavaScript • React • React Native • Kotlin • angular • HTML/CSS`}</span>
                </p>
                <p className="h-[54px] relative shrink-0 w-full" data-node-id="123:741">
                  <span className="font-['Poppins:SemiBold'] leading-[27px]">{`Backend & Dados:`}</span>
                  <span className="font-['Poppins:Medium'] leading-[27px]">{` `}</span>
                  <span className="leading-[27px]">Node.js • Python • SQL • Supabase • Firebase • Git</span>
                </p>
                <p className="relative shrink-0 w-full" data-node-id="123:742">
                  <span className="font-['Poppins:SemiBold'] leading-[27px]">{`Práticas & Padrões: `}</span>
                  <span className="leading-[27px]">{`Acessibilidade & Design Inclusivo (WCAG / A11y) • Design Systems • Metodologias Ágeis (Scrum/Kanban) • Testes & Qualidade de Software`}</span>
                </p>
              </div>
            </div>
            <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[15px] items-start leading-[0] left-[133px] not-italic text-[#223956] top-[871px] tracking-[0.66px] w-[423px]" data-node-id="123:743">
              <p className="capitalize font-['Poppins:Regular'] relative shrink-0 text-[0px] w-full" data-node-id="123:744">
                <span className="font-['Poppins:Bold'] leading-[27px] text-[22px]">TELEFONE:</span>
                <span className="leading-[27px] text-[22px]">{` (88) 998363845`}</span>
              </p>
              <p className="font-['Poppins:SemiBold'] relative shrink-0 text-[0px] w-full" data-node-id="123:745">
                <span className="font-['Poppins:Bold'] leading-[27px] text-[22px]">EMAIL</span>
                <span className="leading-[27px] text-[22px]">{`: `}</span>
                <span className="font-['Poppins:Regular'] leading-[27px] text-[22px]">mariavitoriadz@gmail.com</span>
              </p>
              <a className="block font-['Poppins:Bold'] relative shrink-0 text-[22px] w-full" href="https://github.com/vitoriadz" data-node-id="123:746" target="_blank">
                <p className="[text-underline-position:from-font] cursor-pointer decoration-from-font decoration-solid leading-[27px] underline">GITHUB</p>
              </a>
            </div>
            <div className="absolute content-stretch flex flex-col items-start left-[930px] top-[860px] w-[423px]" data-node-id="123:747">
              <div className="[word-break:break-word] capitalize font-['Poppins:Bold'] leading-[0] not-italic relative shrink-0 text-[#223956] text-[24px] tracking-[0.72px] w-full" data-node-id="123:748">
                <p className="mb-0">
                  <span className="leading-[40px]">Português:</span>
                  <span className="[word-break:break-word] font-['Poppins:Regular'] leading-[40px] not-italic">{` Nativo`}</span>
                </p>
                <p>
                  <span className="leading-[40px]">{`Inglês: `}</span>
                  <span className="[word-break:break-word] font-['Poppins:Regular'] leading-[40px] not-italic">Intermediário</span>
                </p>
              </div>
            </div>
            <div className="absolute content-stretch flex flex-col h-[142px] items-start left-[992px] top-[305px] w-[423px]" data-node-id="123:749">
              <p className="[word-break:break-word] capitalize font-['Poppins:Regular'] h-[81px] leading-[0] not-italic relative shrink-0 text-[#223956] text-[18px] tracking-[0.54px] w-[251px]" data-node-id="123:750">
                <span className="font-['Poppins:SemiBold'] leading-[27px]">Soft Skills:</span>
                <span className="leading-[27px]">{` Liderança • Pensamento crítico e criativo • Aprendizagem rápida • Adaptabilidade • Resolução de problemas`}</span>
              </p>
            </div>
          </div>
          <div className="absolute bg-[#4c050d] content-stretch flex flex-col h-[267px] items-start left-0 overflow-clip top-[3491px] w-[1440px]" data-node-id="123:751" data-name="Desktop - 4">
            <div className="h-[267px] relative shrink-0 w-full" data-node-id="123:752" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 267' preserveAspectRatio='none'><g transform='matrix(4.4087e-15 13.35 -12.78 1.451e-16 720 133.5)'><foreignObject x='-1070.4' y='-1070.4' width='2140.8' height='2140.8'><div xmlns='http://www.w3.org/1999/xhtml' style='background-image: conic-gradient(from 90deg, rgb(193, 72, 86) -20.364%, rgb(164, 55, 68) -6.0272%, rgb(135, 38, 49) 8.3094%, rgb(105, 22, 31) 22.646%, rgb(76, 5, 13) 36.983%, rgb(127, 3, 17) 52.787%, rgb(179, 0, 20) 68.591%, rgb(182, 18, 37) 71.353%, rgb(186, 36, 53) 74.114%, rgb(193, 72, 86) 79.636%, rgb(164, 55, 68) 93.973%, rgb(135, 38, 49) 108.31%, rgb(105, 22, 31) 122.65%, rgb(76, 5, 13) 136.98%); opacity:1; height: 100%; width: 100%;'></div></foreignObject></g></svg>\")" }} />
          </div>
          <div className="absolute contents left-[394px] top-[585px]" data-node-id="123:753">
            <p className="[word-break:break-word] absolute font-['Tillana:Regular'] h-[57px] leading-[normal] left-[394px] lowercase not-italic text-[#f9dd8a] text-[40px] top-[585px] w-[201px]" data-node-id="123:754">
              Vitória
            </p>
            <p className="[word-break:break-word] absolute font-['Tillana:Regular'] h-[57px] leading-[normal] left-[399px] lowercase not-italic text-[#f9dd8a] text-[40px] top-[619px] w-[201px]" data-node-id="123:755">{` Diniz`}</p>
            <div className="absolute contents left-[481px] size-[135.505px] top-[606.7px]" data-node-id="123:756" data-name="Mask group">
              <div className="absolute flex h-[127.989px] items-center justify-center left-[476.62px] top-[604.82px] w-[137.992px]" data-node-id="123:758">
                <div className="-scale-y-100 flex-none rotate-[-28.18deg]">
                  <div className="bg-[#f9dd8a] h-[86.024px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[4.376px_1.883px] mask-size-[135.505px_135.505px] relative w-[110.463px]" style={{ maskImage: `url("${imgRectangle116}")` }} />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute contents left-[671px] top-[282px]" data-node-id="123:759">
            <p className="[word-break:break-word] absolute font-['Tillana:Regular'] h-[57px] leading-[normal] left-[779.5px] lowercase not-italic text-[#f9dd8a] text-[40px] top-[379.11px] w-[267px]" data-node-id="123:760">
              dev full-stack
            </p>
            <div className="absolute contents left-[671px] size-[153.663px] top-[282px]" data-node-id="123:761" data-name="Mask group">
              <div className="absolute flex h-[187.304px] items-center justify-center left-[638.13px] top-[274.75px] w-[222.064px]" data-node-id="123:763">
                <div className="flex-none rotate-[166.91deg]">
                  <div className="bg-[#f9dd8a] h-[147.25px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[32.873px_7.247px] mask-size-[153.663px_153.663px] relative w-[193.75px]" style={{ maskImage: `url("${imgRectangle117}")` }} />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute contents left-[770px] top-[601px]" data-node-id="123:764">
            <p className="[word-break:break-word] absolute font-['Tillana:Regular'] h-[57px] leading-[normal] left-[877px] lowercase not-italic text-[#f9dd8a] text-[40px] top-[633px] w-[152px]" data-node-id="123:765">
              designer
            </p>
            <p className="[word-break:break-word] absolute font-['Tillana:Regular'] h-[57px] leading-[normal] left-[871.72px] lowercase not-italic text-[#f9dd8a] text-[40px] top-[671.46px] w-[144px]" data-node-id="123:766">
              ui/ux
            </p>
            <div className="absolute contents left-[770px] size-[122.655px] top-[601px]" data-node-id="123:767" data-name="Mask group">
              <div className="absolute flex h-[153.508px] items-center justify-center left-[790.41px] top-[605.24px] w-[100.426px]" data-node-id="123:769">
                <div className="-scale-y-100 flex-none rotate-[172.77deg]">
                  <div className="bg-[#f9dd8a] h-[144.215px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-20.414px_-4.238px] mask-size-[122.655px_122.655px] relative w-[82.929px]" style={{ maskImage: `url("${imgRectangle118}")` }} />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute contents left-[459px] top-[443px]" data-node-id="123:770">
            <div className="absolute h-[133.006px] left-[464px] top-[443px] w-[122.988px]" data-node-id="123:771">
              <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector3} />
            </div>
            <p className="[word-break:break-word] absolute font-['Poppins:ExtraBold'] leading-[normal] left-[605px] not-italic text-[#f7f6d8] text-[70px] top-[443px] whitespace-nowrap" data-node-id="123:772">
              Portifolio
            </p>
            <div className="absolute h-[63px] left-[687px] top-[513px] w-[251.509px]" data-node-id="123:773" data-name="vantus">
              <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgVantus} />
            </div>
            <div className="absolute flex h-[33.662px] items-center justify-center left-[708.66px] top-[542.7px] w-[28.279px]" data-node-id="123:780">
              <div className="-scale-y-100 flex-none rotate-[-149.48deg]">
                <div className="h-[30.228px] relative w-[15.008px]" data-name="Vector">
                  <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector} />
                </div>
              </div>
            </div>
            <div className="absolute h-[133.006px] left-[459px] top-[443px] w-[122.988px]" data-node-id="123:781">
              <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector8} />
            </div>
          </div>
          <div className="absolute contents left-[344px] top-[3515px]" data-node-id="123:782" data-name="tituloProjetosImg">
            <div className="absolute h-[205.694px] left-[351.35px] top-[3515px] w-[180.853px]" data-node-id="123:783">
              <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector9} />
            </div>
            <p className="[word-break:break-word] absolute font-['Poppins:ExtraBold'] h-[163.105px] leading-[normal] left-[575.07px] not-italic text-[#f7f6d8] text-[120px] top-[3539.47px] w-[550.934px]" data-node-id="123:784">
              Projetos
            </p>
            <div className="absolute h-[205.694px] left-[344px] top-[3515px] w-[180.853px]" data-node-id="123:785">
              <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector10} />
            </div>
          </div>
          <div className="absolute bg-[#f7f6d8] h-[15560px] left-0 overflow-x-clip overflow-y-auto top-[3758px] w-[1440px]" data-node-id="123:786" data-name="Desktop - 11">
            <div className="absolute bg-[#f7f6d8] h-[17872px] left-0 top-0 w-[1440px]" data-node-id="I123:786;61:8952" />
            <div className="absolute h-[17870px] left-0 top-[69px] w-[1437px]" data-node-id="I123:786;61:8953">
              <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame3} />
            </div>
            <div className="absolute content-stretch flex flex-col gap-[90px] items-start leading-[0] left-[81px] top-[314px]" data-node-id="I123:786;61:8970">
              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0" data-node-id="I123:786;61:8971">
                <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="I123:786;61:8972">
                  <div className="bg-[#ffe7a2] col-1 h-[22px] ml-[105px] mt-[69px] relative row-1 w-[186px]" data-node-id="I123:786;61:8973" />
                  <p className="[word-break:break-word] col-1 font-['Poppins:ExtraBold'] h-[78px] leading-[normal] ml-0 mt-0 not-italic relative row-1 text-[#f9dd8a] text-[90px] tracking-[2.7px] w-[880px]" data-node-id="I123:786;61:8974">
                    01
                  </p>
                  <p className="[word-break:break-word] col-1 font-['Times_New_Roman:Italic'] h-[68px] ml-[107px] mt-[35px] not-italic relative row-1 text-[#223956] text-[30px] tracking-[0.9px] w-[281px]" data-node-id="I123:786;61:8975">
                    <span className="leading-[30px]">{`Post Educativo - `}</span>
                    <span className="font-['Times_New_Roman:Bold_Italic'] leading-[30px]">Behaviorismo</span>
                  </p>
                </div>
                <div className="col-1 gap-x-[14px] gap-y-[14px] grid grid-cols-[repeat(4,minmax(0,1fr))] grid-rows-[repeat(2,minmax(0,1fr))] h-[692px] ml-[7px] mt-[135px] overflow-clip relative row-1 w-[1123px]" data-node-id="I123:786;61:8976" data-name="portfolio 1">
                  <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid justify-self-stretch place-items-start relative self-stretch shrink-0" data-node-id="I123:786;61:8977" data-name="Clip path group">
                    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="I123:786;61:8980" data-name="Group">
                      <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="I123:786;61:8981" data-name="Group">
                        <div className="col-1 h-[339.001px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0.001px] mask-size-[270.25px_339px] ml-0 mt-0 relative row-1 w-[270.251px]" data-node-id="I123:786;61:8982" style={{ maskImage: `url("${imgRectangle119}")` }} data-name="Rectangle">
                          <div className="absolute inset-0 overflow-hidden pointer-events-none">
                            <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle120} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid justify-self-stretch place-items-start relative self-stretch shrink-0" data-node-id="I123:786;61:8983" data-name="Clip path group">
                    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[25.31%] mt-0 place-items-start relative row-1" data-node-id="I123:786;61:8986" data-name="Group">
                      <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[25.31%] mt-0 place-items-start relative row-1" data-node-id="I123:786;61:8987" data-name="Group">
                        <div className="col-1 h-[339.001px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0.052px_0.001px] mask-size-[270.25px_339px] ml-[25.31%] mt-0 relative row-1 w-[270.303px]" data-node-id="I123:786;61:8988" style={{ maskImage: `url("${imgRectangle121}")` }} data-name="Rectangle">
                          <div className="absolute inset-0 overflow-hidden pointer-events-none">
                            <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle122} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid justify-self-stretch place-items-start relative self-stretch shrink-0" data-node-id="I123:786;61:8989" data-name="Clip path group">
                    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[50.62%] mt-0 place-items-start relative row-1" data-node-id="I123:786;61:8992" data-name="Group">
                      <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[50.62%] mt-0 place-items-start relative row-1" data-node-id="I123:786;61:8993" data-name="Group">
                        <div className="col-1 h-[339.001px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0.001px] mask-size-[270.25px_339px] ml-[50.62%] mt-0 relative row-1 w-[270.251px]" data-node-id="I123:786;61:8994" style={{ maskImage: `url("${imgRectangle119}")` }} data-name="Rectangle">
                          <div className="absolute inset-0 overflow-hidden pointer-events-none">
                            <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle123} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid justify-self-stretch place-items-start relative self-stretch shrink-0" data-node-id="I123:786;61:8995" data-name="Clip path group">
                    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[75.93%] mt-0 place-items-start relative row-1" data-node-id="I123:786;61:8998" data-name="Group">
                      <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[75.93%] mt-0 place-items-start relative row-1" data-node-id="I123:786;61:8999" data-name="Group">
                        <div className="col-1 h-[339.001px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0.001px] mask-size-[270.25px_339px] ml-[75.93%] mt-0 relative row-1 w-[270.329px]" data-node-id="I123:786;61:9000" style={{ maskImage: `url("${imgRectangle124}")` }} data-name="Rectangle">
                          <div className="absolute inset-0 overflow-hidden pointer-events-none">
                            <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle120} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid justify-self-stretch place-items-start relative self-stretch shrink-0" data-node-id="I123:786;61:9001" data-name="Clip path group">
                    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-[51.01%] place-items-start relative row-1" data-node-id="I123:786;61:9004" data-name="Group">
                      <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-[51.01%] place-items-start relative row-1" data-node-id="I123:786;61:9005" data-name="Group">
                        <div className="col-1 h-[339.001px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[270.25px_339px] ml-0 mt-[51.01%] relative row-1 w-[270.251px]" data-node-id="I123:786;61:9006" style={{ maskImage: `url("${imgRectangle119}")` }} data-name="Rectangle">
                          <div className="absolute inset-0 overflow-hidden pointer-events-none">
                            <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle125} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid justify-self-stretch place-items-start relative self-stretch shrink-0" data-node-id="I123:786;61:9007" data-name="Clip path group">
                    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[25.31%] mt-[51.01%] place-items-start relative row-1" data-node-id="I123:786;61:9010" data-name="Group">
                      <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[25.31%] mt-[51.01%] place-items-start relative row-1" data-node-id="I123:786;61:9011" data-name="Group">
                        <div className="col-1 h-[339.001px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0.052px_0px] mask-size-[270.25px_339px] ml-[25.31%] mt-[51.01%] relative row-1 w-[270.303px]" data-node-id="I123:786;61:9012" style={{ maskImage: `url("${imgRectangle121}")` }} data-name="Rectangle">
                          <div className="absolute inset-0 overflow-hidden pointer-events-none">
                            <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle126} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid justify-self-stretch place-items-start relative self-stretch shrink-0" data-node-id="I123:786;61:9013" data-name="Clip path group">
                    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[50.62%] mt-[51.01%] place-items-start relative row-1" data-node-id="I123:786;61:9016" data-name="Group">
                      <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[50.62%] mt-[51.01%] place-items-start relative row-1" data-node-id="I123:786;61:9017" data-name="Group">
                        <div className="col-1 h-[339.001px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[270.25px_339px] ml-[50.62%] mt-[51.01%] relative row-1 w-[270.251px]" data-node-id="I123:786;61:9018" style={{ maskImage: `url("${imgRectangle119}")` }} data-name="Rectangle">
                          <div className="absolute inset-0 overflow-hidden pointer-events-none">
                            <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle127} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid justify-self-stretch place-items-start relative self-stretch shrink-0" data-node-id="I123:786;61:9019" data-name="Clip path group">
                    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[75.93%] mt-[51.01%] place-items-start relative row-1" data-node-id="I123:786;61:9022" data-name="Group">
                      <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[75.93%] mt-[51.01%] place-items-start relative row-1" data-node-id="I123:786;61:9023" data-name="Group">
                        <div className="col-1 h-[339.001px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[270.25px_339px] ml-[75.93%] mt-[51.01%] relative row-1 w-[270.329px]" data-node-id="I123:786;61:9024" style={{ maskImage: `url("${imgRectangle124}")` }} data-name="Rectangle">
                          <div className="absolute inset-0 overflow-hidden pointer-events-none">
                            <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle125} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0" data-node-id="I123:786;61:9025">
                <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="I123:786;61:9026">
                  <p className="[word-break:break-word] col-1 font-['Poppins:ExtraBold'] leading-[normal] ml-0 mt-0 not-italic relative row-1 text-[#f9dd8a] text-[90px] tracking-[2.7px] w-[880px]" data-node-id="I123:786;61:9027">
                    02
                  </p>
                  <div className="bg-[#ffe7a2] col-1 h-[22px] ml-[127px] mt-[69px] relative row-1 w-[98px]" data-node-id="I123:786;61:9028" />
                  <p className="[word-break:break-word] col-1 font-['Times_New_Roman:Italic'] h-[68px] ml-[127px] mt-[35px] not-italic relative row-1 text-[#223956] text-[30px] tracking-[0.9px] w-[281px]" data-node-id="I123:786;61:9029">
                    <span className="leading-[30px]">{`Post Educativo - `}</span>
                    <span className="font-['Times_New_Roman:Bold_Italic'] leading-[30px]">Gestalt</span>
                  </p>
                </div>
                <div className="col-1 h-[930px] ml-[3px] mt-[135px] overflow-clip relative row-1 w-[1122px]" data-node-id="I123:786;61:9030" data-name="portfolio (1) 1">
                  <div className="absolute contents inset-[50.86%_-0.45%_-0.15%_67.81%]" data-node-id="I123:786;61:9031" data-name="Clip path group">
                    <div className="absolute contents inset-[50.86%_-0.47%_-0.17%_67.8%]" data-node-id="I123:786;61:9034" data-name="Group">
                      <div className="absolute contents inset-[50.86%_-0.47%_-0.17%_67.8%]" data-node-id="I123:786;61:9035" data-name="Group">
                        <div className="absolute inset-[50.86%_-0.47%_-0.17%_67.8%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0.033px_-0.001px] mask-size-[366.25px_458.407px]" data-node-id="I123:786;61:9036" style={{ maskImage: `url("${imgRectangle128}")` }} data-name="Rectangle">
                          <div className="absolute inset-0 overflow-hidden pointer-events-none">
                            <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle129} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="absolute contents inset-[0.04%_33.44%_50.65%_33.89%]" data-node-id="I123:786;61:9037" data-name="Clip path group">
                    <div className="absolute contents inset-[0.04%_33.44%_50.65%_33.89%]" data-node-id="I123:786;61:9040" data-name="Group">
                      <div className="absolute contents inset-[0.04%_33.44%_50.65%_33.89%]" data-node-id="I123:786;61:9041" data-name="Group">
                        <div className="absolute inset-[0.04%_33.44%_50.65%_33.89%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-0.002px_0.002px] mask-size-[366.546px_458.618px]" data-node-id="I123:786;61:9042" style={{ maskImage: `url("${imgRectangle130}")` }} data-name="Rectangle">
                          <div className="absolute inset-0 overflow-hidden pointer-events-none">
                            <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle131} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="absolute contents inset-[50.86%_33.44%_-0.15%_33.89%]" data-node-id="I123:786;61:9043" data-name="Clip path group">
                    <div className="absolute contents inset-[50.86%_33.44%_-0.17%_33.89%]" data-node-id="I123:786;61:9046" data-name="Group">
                      <div className="absolute contents inset-[50.86%_33.44%_-0.17%_33.89%]" data-node-id="I123:786;61:9047" data-name="Group">
                        <div className="absolute inset-[50.86%_33.44%_-0.17%_33.89%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-0.002px_-0.001px] mask-size-[366.546px_458.407px]" data-node-id="I123:786;61:9048" style={{ maskImage: `url("${imgRectangle132}")` }} data-name="Rectangle">
                          <div className="absolute inset-0 overflow-hidden pointer-events-none">
                            <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle133} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="absolute contents inset-[0.04%_-0.45%_50.65%_67.81%]" data-node-id="I123:786;61:9049" data-name="Clip path group">
                    <div className="absolute contents inset-[0.04%_-0.47%_50.65%_67.8%]" data-node-id="I123:786;61:9052" data-name="Group">
                      <div className="absolute contents inset-[0.04%_-0.47%_50.65%_67.8%]" data-node-id="I123:786;61:9053" data-name="Group">
                        <div className="absolute inset-[0.04%_-0.47%_50.65%_67.8%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0.033px_0.002px] mask-size-[366.25px_458.618px]" data-node-id="I123:786;61:9054" style={{ maskImage: `url("${imgRectangle134}")` }} data-name="Rectangle">
                          <div className="absolute inset-0 overflow-hidden pointer-events-none">
                            <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle135} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="absolute contents inset-[0.04%_67.36%_50.65%_0]" data-node-id="I123:786;61:9055" data-name="Clip path group">
                    <div className="absolute contents inset-[0.04%_67.33%_50.65%_0]" data-node-id="I123:786;61:9058" data-name="Group">
                      <div className="absolute contents inset-[0.04%_67.33%_50.65%_0]" data-node-id="I123:786;61:9059" data-name="Group">
                        <div className="absolute inset-[0.04%_67.33%_50.65%_0] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0.002px] mask-size-[366.25px_458.618px]" data-node-id="I123:786;61:9060" style={{ maskImage: `url("${imgRectangle134}")` }} data-name="Rectangle">
                          <div className="absolute inset-0 overflow-hidden pointer-events-none">
                            <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle136} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="absolute contents inset-[50.86%_67.36%_-0.15%_0]" data-node-id="I123:786;61:9061" data-name="Clip path group">
                    <div className="absolute contents inset-[50.86%_67.33%_-0.17%_0]" data-node-id="I123:786;61:9064" data-name="Group">
                      <div className="absolute contents inset-[50.86%_67.33%_-0.17%_0]" data-node-id="I123:786;61:9065" data-name="Group">
                        <div className="absolute inset-[50.86%_67.33%_-0.17%_0] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_-0.002px] mask-size-[366.25px_458.407px]" data-node-id="I123:786;61:9066" style={{ maskImage: `url("${imgRectangle128}")` }} data-name="Rectangle">
                          <div className="absolute inset-0 overflow-hidden pointer-events-none">
                            <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle129} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0" data-node-id="I123:786;61:9067">
                <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="I123:786;61:9068">
                  <p className="[word-break:break-word] col-1 font-['Poppins:ExtraBold'] leading-[normal] ml-0 mt-0 not-italic relative row-1 text-[#f9dd8a] text-[90px] tracking-[2.7px] w-[880px]" data-node-id="I123:786;61:9069">
                    03
                  </p>
                  <div className="bg-[#ffe7a2] col-1 h-[22px] ml-[127px] mt-[69px] relative row-1 w-[276px]" data-node-id="I123:786;61:9070" />
                  <p className="[word-break:break-word] col-1 font-['Times_New_Roman:Italic'] h-[68px] ml-[127px] mt-[35px] not-italic relative row-1 text-[#223956] text-[30px] tracking-[0.9px] w-[281px]" data-node-id="I123:786;61:9071">
                    <span className="leading-[30px]">{`Post Educativo - `}</span>
                    <span className="font-['Times_New_Roman:Bold_Italic'] leading-[30px]">Teoria Sociocultural</span>
                  </p>
                </div>
                <div className="col-1 content-stretch flex gap-[14px] items-center ml-0 mt-[135px] overflow-clip relative row-1" data-node-id="I123:786;61:9072" data-name="portfolio (2) 1">
                  <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0" data-node-id="I123:786;61:9073" data-name="Clip path group">
                    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="I123:786;61:9076" data-name="Group">
                      <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="I123:786;61:9077" data-name="Group">
                        <div className="col-1 h-[455.818px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0.003px] mask-size-[364.114px_455.812px] ml-0 mt-0 relative row-1 w-[364.344px]" data-node-id="I123:786;61:9078" style={{ maskImage: `url("${imgRectangle137}")` }} data-name="Rectangle">
                          <div className="absolute inset-0 overflow-hidden pointer-events-none">
                            <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle138} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0" data-node-id="I123:786;61:9079" data-name="Clip path group">
                    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[-0.69px] mt-0 place-items-start relative row-1" data-node-id="I123:786;61:9082" data-name="Group">
                      <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="I123:786;61:9083" data-name="Group">
                        <div className="col-1 h-[455.818px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0.689px_0.003px] mask-size-[363.655px_455.812px] ml-0 mt-0 relative row-1 w-[364.344px]" data-node-id="I123:786;61:9084" style={{ maskImage: `url("${imgRectangle139}")` }} data-name="Rectangle">
                          <div className="absolute inset-0 overflow-hidden pointer-events-none">
                            <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle140} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0" data-node-id="I123:786;61:9085" data-name="Clip path group">
                    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="I123:786;61:9088" data-name="Group">
                      <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="I123:786;61:9089" data-name="Group">
                        <div className="col-1 h-[455.818px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0.003px] mask-size-[364.343px_455.812px] ml-0 mt-0 relative row-1 w-[364.344px]" data-node-id="I123:786;61:9090" style={{ maskImage: `url("${imgRectangle141}")` }} data-name="Rectangle">
                          <div className="absolute inset-0 overflow-hidden pointer-events-none">
                            <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle142} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[378px] mt-[605px] place-items-start relative row-1" data-node-id="I123:786;61:9091" data-name="Clip path group">
                  <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="I123:786;61:9094" data-name="Group">
                    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="I123:786;61:9095" data-name="Group">
                      <div className="col-1 h-[455.418px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-0.001px_0.003px] mask-size-[364.281px_455.411px] ml-0 mt-0 relative row-1 w-[364.282px]" data-node-id="I123:786;61:9096" style={{ maskImage: `url("${imgRectangle143}")` }} data-name="Rectangle">
                        <div className="absolute inset-0 overflow-hidden pointer-events-none">
                          <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle144} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-[605px] place-items-start relative row-1" data-node-id="I123:786;61:9097" data-name="Clip path group">
                  <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="I123:786;61:9100" data-name="Group">
                    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="I123:786;61:9101" data-name="Group">
                      <div className="col-1 h-[455.418px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-0.001px_0.003px] mask-size-[364.281px_455.411px] ml-0 mt-0 relative row-1 w-[364.282px]" data-node-id="I123:786;61:9102" style={{ maskImage: `url("${imgRectangle145}")` }} data-name="Rectangle">
                        <div className="absolute inset-0 overflow-hidden pointer-events-none">
                          <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle146} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0" data-node-id="I123:786;61:9103">
                <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="I123:786;61:9104">
                  <p className="[word-break:break-word] col-1 font-['Poppins:ExtraBold'] leading-[normal] ml-0 mt-0 not-italic relative row-1 text-[#f9dd8a] text-[90px] tracking-[2.7px] w-[880px]" data-node-id="I123:786;61:9105">{`04 `}</p>
                  <div className="bg-[#ffe7a2] col-1 h-[22px] ml-[135px] mt-[69px] relative row-1 w-[444px]" data-node-id="I123:786;61:9106" />
                  <div className="[word-break:break-word] col-1 font-['Times_New_Roman:Italic'] h-[68px] ml-[137px] mt-[35px] not-italic relative row-1 text-[#223956] text-[30px] tracking-[0.9px] w-[464px] whitespace-pre-wrap" data-node-id="I123:786;61:9107">
                    <p className="leading-[30px] mb-0">{`Post Informativo - `}</p>
                    <p className="font-['Times_New_Roman:Bold_Italic'] leading-[30px]">{`Conheça o Instituto UFC Virtual `}</p>
                  </div>
                </div>
                <div className="col-1 gap-x-[14px] gap-y-[14px] grid grid-cols-[repeat(3,minmax(0,1fr))] grid-rows-[repeat(2,minmax(0,1fr))] h-[914px] ml-0 mt-[135px] overflow-clip relative row-1 w-[1122px]" data-node-id="I123:786;61:9108" data-name="portfolio (3) 1">
                  <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid justify-self-stretch place-items-start relative self-stretch shrink-0" data-node-id="I123:786;61:9109" data-name="Clip path group">
                    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="I123:786;61:9112" data-name="Group">
                      <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="I123:786;61:9113" data-name="Group">
                        <div className="col-1 h-[450.417px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0.001px_0px] mask-size-[364.667px_450px] ml-0 mt-0 relative row-1 w-[364.668px]" data-node-id="I123:786;61:9114" style={{ maskImage: `url("${imgRectangle147}")` }} data-name="Rectangle">
                          <div className="absolute inset-0 overflow-hidden pointer-events-none">
                            <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle148} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid justify-self-stretch place-items-start relative self-stretch shrink-0" data-node-id="I123:786;61:9115" data-name="Group">
                    <div className="col-1 h-[450px] ml-[33.75%] mt-0 relative row-1 w-[364.667px]" data-node-id="I123:786;61:9116" data-name="Rectangle">
                      <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle149} />
                      </div>
                    </div>
                  </div>
                  <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid justify-self-stretch place-items-start relative self-stretch shrink-0" data-node-id="I123:786;61:9117" data-name="Clip path group">
                    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[67.45%] mt-0 place-items-start relative row-1" data-node-id="I123:786;61:9120" data-name="Group">
                      <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[67.45%] mt-0 place-items-start relative row-1" data-node-id="I123:786;61:9121" data-name="Group">
                        <div className="col-1 h-[450.417px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0.554px_0px] mask-size-[364.667px_450px] ml-[67.45%] mt-0 relative row-1 w-[365.222px]" data-node-id="I123:786;61:9122" style={{ maskImage: `url("${imgRectangle150}")` }} data-name="Rectangle">
                          <div className="absolute inset-0 overflow-hidden pointer-events-none">
                            <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle151} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid justify-self-stretch place-items-start relative self-stretch shrink-0" data-node-id="I123:786;61:9123" data-name="Clip path group">
                    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-[50.77%] place-items-start relative row-1" data-node-id="I123:786;61:9126" data-name="Group">
                      <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-[50.77%] place-items-start relative row-1" data-node-id="I123:786;61:9127" data-name="Group">
                        <div className="col-1 h-[450px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0.001px_0.001px] mask-size-[364.667px_450px] ml-0 mt-[50.77%] relative row-1 w-[364.668px]" data-node-id="I123:786;61:9128" style={{ maskImage: `url("${imgRectangle152}")` }} data-name="Rectangle">
                          <div className="absolute inset-0 overflow-hidden pointer-events-none">
                            <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle153} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid justify-self-stretch place-items-start relative self-stretch shrink-0" data-node-id="I123:786;61:9129" data-name="Clip path group">
                    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[33.74%] mt-[50.77%] place-items-start relative row-1" data-node-id="I123:786;61:9132" data-name="Group">
                      <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[33.74%] mt-[50.77%] place-items-start relative row-1" data-node-id="I123:786;61:9133" data-name="Group">
                        <div className="col-1 h-[450px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0.137px_0.001px] mask-size-[364.667px_450px] ml-[33.74%] mt-[50.77%] relative row-1 w-[365.174px]" data-node-id="I123:786;61:9134" style={{ maskImage: `url("${imgRectangle154}")` }} data-name="Rectangle">
                          <div className="absolute inset-0 overflow-hidden pointer-events-none">
                            <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle155} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid justify-self-stretch place-items-start relative self-stretch shrink-0" data-node-id="I123:786;61:9135" data-name="Clip path group">
                    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[67.45%] mt-[50.77%] place-items-start relative row-1" data-node-id="I123:786;61:9138" data-name="Group">
                      <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[67.45%] mt-[50.77%] place-items-start relative row-1" data-node-id="I123:786;61:9139" data-name="Group">
                        <div className="col-1 h-[450px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0.554px_0.001px] mask-size-[364.667px_450px] ml-[67.45%] mt-[50.77%] relative row-1 w-[365.222px]" data-node-id="I123:786;61:9140" style={{ maskImage: `url("${imgRectangle156}")` }} data-name="Rectangle">
                          <div className="absolute inset-0 overflow-hidden pointer-events-none">
                            <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle157} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0" data-node-id="I123:786;61:9141">
                <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="I123:786;61:9142">
                  <p className="[word-break:break-word] col-1 font-['Poppins:ExtraBold'] leading-[normal] ml-0 mt-0 not-italic relative row-1 text-[#f9dd8a] text-[90px] tracking-[2.7px] w-[880px]" data-node-id="I123:786;61:9143">{`05 `}</p>
                  <div className="bg-[#ffe7a2] col-1 h-[22px] ml-[135px] mt-[69px] relative row-1 w-[444px]" data-node-id="I123:786;61:9144" />
                  <div className="[word-break:break-word] col-1 font-['Times_New_Roman:Italic'] h-[68px] ml-[137px] mt-[35px] not-italic relative row-1 text-[#223956] text-[30px] tracking-[0.9px] w-[464px] whitespace-pre-wrap" data-node-id="I123:786;61:9145">
                    <p className="leading-[30px] mb-0">{`Post de Divulgação - `}</p>
                    <p className="font-['Times_New_Roman:Bold_Italic'] leading-[30px]">{`Marca “Padalia” `}</p>
                  </div>
                </div>
                <div className="col-1 gap-x-[14px] gap-y-[14px] grid grid-cols-[repeat(3,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] ml-0 mt-[135px] overflow-clip relative row-1 w-[1122px]" data-node-id="I123:786;61:9146" data-name="portfolio (3) 1">
                  <div className="aspect-[1080/1350] justify-self-stretch relative shrink-0" data-node-id="I123:786;61:9147" data-name="1 85">
                    <img loading="lazy" decoding="async" alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img185} />
                  </div>
                  <div className="aspect-[1080/1350] justify-self-stretch relative shrink-0" data-node-id="I123:786;61:9148" data-name="3 6">
                    <img loading="lazy" decoding="async" alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img36} />
                  </div>
                  <div className="aspect-[1080/1350] justify-self-stretch relative shrink-0" data-node-id="I123:786;61:9149" data-name="2 10">
                    <img loading="lazy" decoding="async" alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img210} />
                  </div>
                  <div className="aspect-[1080/1350] justify-self-stretch relative shrink-0" data-node-id="I123:786;61:9150" data-name="4 1">
                    <img loading="lazy" decoding="async" alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img41} />
                  </div>
                  <div className="aspect-[1080/1350] justify-self-stretch relative shrink-0" data-node-id="I123:786;61:9151" data-name="5 63">
                    <img loading="lazy" decoding="async" alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img563} />
                  </div>
                  <div className="aspect-[1080/1350] justify-self-stretch relative shrink-0" data-node-id="I123:786;61:9152" data-name="6 99">
                    <img loading="lazy" decoding="async" alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img699} />
                  </div>
                </div>
              </div>
              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0" data-node-id="I123:786;61:9153">
                <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="I123:786;61:9154">
                  <p className="[word-break:break-word] col-1 font-['Poppins:ExtraBold'] leading-[normal] ml-0 mt-0 not-italic relative row-1 text-[#f9dd8a] text-[90px] tracking-[2.7px] w-[880px]" data-node-id="I123:786;61:9155">{`06 `}</p>
                  <div className="bg-[#ffe7a2] col-1 h-[22px] ml-[135px] mt-[69.33px] relative row-1 w-[256px]" data-node-id="I123:786;61:9156" />
                  <div className="[word-break:break-word] col-1 font-['Times_New_Roman:Italic'] h-[68px] ml-[137px] mt-[35px] not-italic relative row-1 text-[#223956] text-[30px] tracking-[0.9px] w-[464px] whitespace-pre-wrap" data-node-id="I123:786;61:9157">
                    <p className="leading-[30px] mb-0">{`Post de Divulgação - `}</p>
                    <p className="font-['Times_New_Roman:Bold_Italic'] leading-[30px]">{`Semana Zero SMD `}</p>
                  </div>
                </div>
                <div className="col-1 h-[914px] ml-0 mt-[135px] overflow-clip relative row-1 w-[1122px]" data-node-id="I123:786;61:9158" data-name="portfolio (3) 1">
                  <div className="absolute h-[1068px] left-0 overflow-clip right-[-149px] top-[0.33px]" data-node-id="I123:786;61:9159" data-name="portfolio (4) 1">
                    <div className="absolute contents inset-[0.03%_72.07%_58.05%_0]" data-node-id="I123:786;61:9160" data-name="Clip path group">
                      <div className="absolute contents inset-[0.03%_71.99%_58.05%_-0.12%]" data-node-id="I123:786;61:9163" data-name="Group">
                        <div className="absolute contents inset-[0.03%_71.99%_58.05%_-0.12%]" data-node-id="I123:786;61:9164" data-name="Group">
                          <div className="absolute inset-[0.03%_71.99%_58.05%_-0.12%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[1.546px_0.002px] mask-size-[355.043px_447.659px]" data-node-id="I123:786;61:9165" style={{ maskImage: `url("${imgRectangle158}")` }} data-name="Rectangle">
                            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                              <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle159} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute contents inset-[0_43.1%_58.05%_29.04%]" data-node-id="I123:786;61:9166" data-name="Clip path group">
                      <div className="absolute contents inset-[0_43.02%_58.05%_28.91%]" data-node-id="I123:786;61:9169" data-name="Group">
                        <div className="absolute contents inset-[0_43.02%_58.05%_28.91%]" data-node-id="I123:786;61:9170" data-name="Group">
                          <div className="absolute inset-[0_43.02%_58.05%_28.91%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[1.542px_0.002px] mask-size-[354.185px_448.012px]" data-node-id="I123:786;61:9171" style={{ maskImage: `url("${imgRectangle160}")` }} data-name="Rectangle">
                            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                              <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle161} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute contents inset-[43.26%_14.14%_14.42%_58.03%]" data-node-id="I123:786;61:9172" data-name="Clip path group">
                      <div className="absolute contents inset-[43.21%_13.92%_14.39%_57.77%]" data-node-id="I123:786;61:9175" data-name="Group">
                        <div className="absolute contents inset-[43.21%_13.92%_14.39%_57.77%]" data-node-id="I123:786;61:9176" data-name="Group">
                          <div className="absolute inset-[43.21%_13.92%_14.39%_57.77%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[3.224px_0.523px] mask-size-[353.767px_452.018px]" data-node-id="I123:786;61:9177" style={{ maskImage: `url("${imgRectangle162}")` }} data-name="Rectangle">
                            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                              <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle163} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute contents inset-[43.26%_72.13%_14.85%_0]" data-node-id="I123:786;61:9178" data-name="Clip path group">
                      <div className="absolute contents inset-[43.26%_72%_14.82%_-0.14%]" data-node-id="I123:786;61:9181" data-name="Group">
                        <div className="absolute contents inset-[43.26%_72%_14.82%_-0.14%]" data-node-id="I123:786;61:9182" data-name="Group">
                          <div className="absolute inset-[43.26%_72%_14.82%_-0.14%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[1.749px_0px] mask-size-[354.187px_447.36px]" data-node-id="I123:786;61:9183" style={{ maskImage: `url("${imgRectangle164}")` }} data-name="Rectangle">
                            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                              <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle165} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute contents inset-[0_14.11%_58.05%_58.03%]" data-node-id="I123:786;61:9184" data-name="Clip path group">
                      <div className="absolute contents inset-[0_13.81%_57.08%_57.72%]" data-node-id="I123:786;61:9187" data-name="Group">
                        <div className="absolute contents inset-[0_13.81%_57.08%_57.72%]" data-node-id="I123:786;61:9188" data-name="Group">
                          <div className="absolute inset-[0_13.81%_57.08%_57.72%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[3.929px_0.002px] mask-size-[354.187px_448.012px]" data-node-id="I123:786;61:9189" style={{ maskImage: `url("${imgRectangle166}")` }} data-name="Rectangle">
                            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                              <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle167} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute contents inset-[43.26%_43.08%_14.87%_29.04%]" data-node-id="I123:786;61:9190" data-name="Clip path group">
                      <div className="absolute contents inset-[43.21%_43%_14.87%_28.91%]" data-node-id="I123:786;61:9193" data-name="Group">
                        <div className="absolute contents inset-[43.21%_43%_14.87%_28.91%]" data-node-id="I123:786;61:9194" data-name="Group">
                          <div className="absolute inset-[43.21%_43%_14.87%_28.91%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[1.545px_0.523px] mask-size-[354.462px_447.137px]" data-node-id="I123:786;61:9195" style={{ maskImage: `url("${imgRectangle168}")` }} data-name="Rectangle">
                            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                              <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle169} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0" data-node-id="I123:786;61:9196">
                <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="I123:786;61:9197">
                  <p className="[word-break:break-word] col-1 font-['Poppins:ExtraBold'] leading-[normal] ml-0 mt-0 not-italic relative row-1 text-[#f9dd8a] text-[90px] tracking-[2.7px] w-[880px]" data-node-id="I123:786;61:9198">{`07 `}</p>
                  <div className="bg-[#ffe7a2] col-1 h-[22px] ml-[135px] mt-[69px] relative row-1 w-[444px]" data-node-id="I123:786;61:9199" />
                  <div className="[word-break:break-word] col-1 font-['Times_New_Roman:Italic'] h-[68px] ml-[137px] mt-[35px] not-italic relative row-1 text-[#223956] text-[30px] tracking-[0.9px] w-[464px] whitespace-pre-wrap" data-node-id="I123:786;61:9200">
                    <p className="leading-[30px] mb-0">{`Post de Divulgação - `}</p>
                    <p className="font-['Times_New_Roman:Bold_Italic'] leading-[30px]">{`Marca “Dudu’s Pizza” `}</p>
                  </div>
                </div>
                <div className="col-1 content-stretch flex flex-col items-start ml-0 mt-[135px] overflow-clip relative row-1" data-node-id="I123:786;61:9201" data-name="portfolio (3) 1">
                  <div className="h-[459px] overflow-clip relative shrink-0 w-[1122px]" data-node-id="I123:786;61:9202" data-name="portfolio (5) 1">
                    <div className="absolute contents inset-[0_33.67%_0.57%_33.81%]" data-node-id="I123:786;61:9203" data-name="Clip path group">
                      <div className="absolute contents inset-[0_33.61%_0.43%_33.81%]" data-node-id="I123:786;61:9206" data-name="Group">
                        <div className="absolute contents inset-[0_33.61%_0.43%_33.81%]" data-node-id="I123:786;61:9207" data-name="Group">
                          <div className="absolute inset-[0_33.61%_0.43%_33.81%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0.003px_0px] mask-size-[364.833px_456.362px]" data-node-id="I123:786;61:9208" style={{ maskImage: `url("${imgRectangle170}")` }} data-name="Rectangle">
                            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                              <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle171} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute contents inset-[0_-0.15%_0.43%_67.58%]" data-node-id="I123:786;61:9209" data-name="Group">
                      <div className="absolute inset-[0_-0.15%_0.43%_67.58%]" data-node-id="I123:786;61:9210" data-name="Rectangle">
                        <div className="absolute inset-0 overflow-hidden pointer-events-none">
                          <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle172} />
                        </div>
                      </div>
                    </div>
                    <div className="absolute contents inset-[0_67.43%_0.57%_0]" data-node-id="I123:786;61:9211" data-name="Clip path group">
                      <div className="absolute contents inset-[0_67.43%_0.43%_0]" data-node-id="I123:786;61:9214" data-name="Group">
                        <div className="absolute contents inset-[0_67.43%_0.43%_0]" data-node-id="I123:786;61:9215" data-name="Group">
                          <div className="absolute inset-[0_67.43%_0.43%_0] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[365.44px_456.362px]" data-node-id="I123:786;61:9216" style={{ maskImage: `url("${imgRectangle173}")` }} data-name="Rectangle">
                            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                              <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle174} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0" data-node-id="I123:786;61:9217">
                <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="I123:786;61:9218">
                  <p className="[word-break:break-word] col-1 font-['Poppins:ExtraBold'] leading-[normal] ml-0 mt-0 not-italic relative row-1 text-[#f9dd8a] text-[90px] tracking-[2.7px] w-[880px]" data-node-id="I123:786;61:9219">{`08 `}</p>
                  <div className="bg-[#ffe7a2] col-1 h-[22px] ml-[135px] mt-[68.92px] relative row-1 w-[417px]" data-node-id="I123:786;61:9220" />
                  <div className="[word-break:break-word] col-1 font-['Times_New_Roman:Italic'] h-[68px] ml-[137px] mt-[35px] not-italic relative row-1 text-[#223956] text-[30px] tracking-[0.9px] w-[464px] whitespace-pre-wrap" data-node-id="I123:786;61:9221">
                    <p className="leading-[30px] mb-0">{`Post de Divulgação - `}</p>
                    <p className="font-['Times_New_Roman:Bold_Italic'] leading-[30px]">Marca “Espetim Arretádibom”</p>
                  </div>
                </div>
                <div className="col-1 content-stretch flex items-start ml-0 mt-[135px] overflow-clip relative row-1" data-node-id="I123:786;61:9222" data-name="portfolio (3) 1">
                  <div className="gap-x-[14px] gap-y-[14px] grid-cols-[repeat(2,fit-content(100%))] grid-rows-[repeat(2,fit-content(100%))] inline-grid leading-[0] relative shrink-0" data-node-id="I123:786;61:9223">
                    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid justify-self-start place-items-start relative self-start shrink-0" data-node-id="I123:786;61:9224" data-name="Clip path group">
                      <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="I123:786;61:9227" data-name="Group">
                        <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="I123:786;61:9228" data-name="Group">
                          <div className="col-1 h-[540.163px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_-0.002px] mask-size-[432.45px_540.164px] ml-0 mt-0 relative row-1 w-[432.452px]" data-node-id="I123:786;61:9229" style={{ maskImage: `url("${imgRectangle175}")` }} data-name="Rectangle">
                            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                              <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle176} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid justify-self-start place-items-start relative self-start shrink-0" data-node-id="I123:786;61:9230" data-name="Clip path group">
                      <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[50.8%] mt-0 place-items-start relative row-1" data-node-id="I123:786;61:9233" data-name="Group">
                        <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[50.8%] mt-0 place-items-start relative row-1" data-node-id="I123:786;61:9234" data-name="Group">
                          <div className="col-1 h-[588.176px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-0.003px_-0.002px] mask-size-[432.45px_540.164px] ml-[50.8%] mt-0 relative row-1 w-[432.578px]" data-node-id="I123:786;61:9235" style={{ maskImage: `url("${imgRectangle177}")` }} data-name="Rectangle">
                            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                              <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle178} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid justify-self-start place-items-start relative self-stretch shrink-0" data-node-id="I123:786;61:9236" data-name="Clip path group">
                      <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-[50.59%] place-items-start relative row-1" data-node-id="I123:786;61:9239" data-name="Group">
                        <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-[50.59%] place-items-start relative row-1" data-node-id="I123:786;61:9240" data-name="Group">
                          <div className="col-1 h-[541.136px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[432.45px_541.137px] ml-0 mt-[50.59%] relative row-1 w-[432.452px]" data-node-id="I123:786;61:9241" style={{ maskImage: `url("${imgRectangle179}")` }} data-name="Rectangle">
                            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                              <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle180} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid justify-self-start place-items-start relative self-start shrink-0" data-node-id="I123:786;61:9242" data-name="Clip path group">
                      <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[50.79%] mt-[50.59%] place-items-start relative row-1" data-node-id="I123:786;61:9245" data-name="Group">
                        <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[50.79%] mt-[50.59%] place-items-start relative row-1" data-node-id="I123:786;61:9246" data-name="Group">
                          <div className="col-1 h-[541.135px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0.067px_-0.002px] mask-size-[432.45px_541.137px] ml-[50.79%] mt-[50.59%] relative row-1 w-[432.515px]" data-node-id="I123:786;61:9247" style={{ maskImage: `url("${imgRectangle181}")` }} data-name="Rectangle">
                            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                              <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle182} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0" data-node-id="I123:786;61:9248">
                <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="I123:786;61:9249">
                  <p className="[word-break:break-word] col-1 font-['Poppins:ExtraBold'] leading-[normal] ml-0 mt-0 not-italic relative row-1 text-[#f9dd8a] text-[90px] tracking-[2.7px] w-[880px]" data-node-id="I123:786;61:9250">{`09 `}</p>
                  <div className="bg-[#ffe7a2] col-1 h-[22px] ml-[135px] mt-[68.62px] relative row-1 w-[231px]" data-node-id="I123:786;61:9251" />
                  <div className="[word-break:break-word] col-1 font-['Times_New_Roman:Italic'] h-[68px] ml-[137px] mt-[35px] not-italic relative row-1 text-[#223956] text-[30px] tracking-[0.9px] w-[464px] whitespace-pre-wrap" data-node-id="I123:786;61:9252">
                    <p className="leading-[30px] mb-0">{`Post de Divulgação - `}</p>
                    <p className="font-['Times_New_Roman:Bold_Italic'] leading-[30px]">Marca “Ubun3”</p>
                  </div>
                </div>
                <div className="col-1 content-stretch flex flex-col items-start ml-0 mt-[135px] overflow-clip relative row-1" data-node-id="I123:786;61:9253" data-name="portfolio (3) 1">
                  <div className="h-[966px] overflow-clip relative shrink-0 w-[1122px]" data-node-id="I123:786;61:9254" data-name="portfolio (7) 1">
                    <div className="absolute contents inset-[50.79%_34.06%_-0.14%_33.63%]" data-node-id="I123:786;61:9255" data-name="Clip path group">
                      <div className="absolute contents inset-[50.79%_34.02%_-0.14%_33.63%]" data-node-id="I123:786;61:9258" data-name="Group">
                        <div className="absolute contents inset-[50.79%_34.02%_-0.14%_33.63%]" data-node-id="I123:786;61:9259" data-name="Group">
                          <div className="absolute inset-[50.79%_34.02%_-0.14%_33.63%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0.002px_-0.002px] mask-size-[362.511px_476.672px]" data-node-id="I123:786;61:9260" style={{ maskImage: `url("${imgRectangle183}")` }} data-name="Rectangle">
                            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                              <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle184} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute contents inset-[0_34.06%_50.66%_33.63%]" data-node-id="I123:786;61:9261" data-name="Clip path group">
                      <div className="absolute contents inset-[0_34.02%_50.66%_33.63%]" data-node-id="I123:786;61:9264" data-name="Group">
                        <div className="absolute contents inset-[0_34.02%_50.66%_33.63%]" data-node-id="I123:786;61:9265" data-name="Group">
                          <div className="absolute inset-[0_34.02%_50.66%_33.63%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0.002px_0px] mask-size-[362.511px_476.672px]" data-node-id="I123:786;61:9266" style={{ maskImage: `url("${imgRectangle185}")` }} data-name="Rectangle">
                            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                              <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle186} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute contents inset-[50.79%_67.62%_-0.14%_0.03%]" data-node-id="I123:786;61:9267" data-name="Clip path group">
                      <div className="absolute contents inset-[50.79%_67.61%_-0.14%_0.03%]" data-node-id="I123:786;61:9270" data-name="Group">
                        <div className="absolute contents inset-[50.79%_67.61%_-0.14%_0.03%]" data-node-id="I123:786;61:9271" data-name="Group">
                          <div className="absolute inset-[50.79%_67.61%_-0.14%_0.03%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0.001px_-0.002px] mask-size-[362.971px_476.672px]" data-node-id="I123:786;61:9272" style={{ maskImage: `url("${imgRectangle187}")` }} data-name="Rectangle">
                            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                              <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle188} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute contents inset-[0_0.49%_50.66%_67.19%]" data-node-id="I123:786;61:9273" data-name="Clip path group">
                      <div className="absolute contents inset-[0_0.47%_50.66%_67.18%]" data-node-id="I123:786;61:9276" data-name="Group">
                        <div className="absolute contents inset-[0_0.47%_50.66%_67.18%]" data-node-id="I123:786;61:9277" data-name="Group">
                          <div className="absolute inset-[0_0.47%_50.66%_67.18%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0.067px_0px] mask-size-[362.59px_476.672px]" data-node-id="I123:786;61:9278" style={{ maskImage: `url("${imgRectangle189}")` }} data-name="Rectangle">
                            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                              <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle190} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute contents inset-[0_67.62%_50.66%_0.03%]" data-node-id="I123:786;61:9279" data-name="Clip path group">
                      <div className="absolute contents inset-[0_67.61%_50.66%_0.03%]" data-node-id="I123:786;61:9282" data-name="Group">
                        <div className="absolute contents inset-[0_67.61%_50.66%_0.03%]" data-node-id="I123:786;61:9283" data-name="Group">
                          <div className="absolute inset-[0_67.61%_50.66%_0.03%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0.001px_0px] mask-size-[362.971px_476.672px]" data-node-id="I123:786;61:9284" style={{ maskImage: `url("${imgRectangle191}")` }} data-name="Rectangle">
                            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                              <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle192} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0" data-node-id="I123:786;61:9285">
                <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="I123:786;61:9286">
                  <p className="[word-break:break-word] col-1 font-['Poppins:ExtraBold'] leading-[normal] ml-0 mt-0 not-italic relative row-1 text-[#f9dd8a] text-[90px] tracking-[2.7px] w-[880px]" data-node-id="I123:786;61:9287">{`10 `}</p>
                  <div className="bg-[#ffe7a2] col-1 h-[22px] ml-[115px] mt-[68.62px] relative row-1 w-[225px]" data-node-id="I123:786;61:9288" />
                  <div className="[word-break:break-word] col-1 font-['Times_New_Roman:Italic'] h-[68px] ml-[117px] mt-[35px] not-italic relative row-1 text-[#223956] text-[30px] tracking-[0.9px] w-[464px] whitespace-pre-wrap" data-node-id="I123:786;61:9289">
                    <p className="leading-[30px] mb-0">{`Post de Divulgação - `}</p>
                    <p className="font-['Times_New_Roman:Bold_Italic'] leading-[30px]">{`Marca “Ubun3” `}</p>
                  </div>
                </div>
                <div className="col-1 content-stretch flex flex-col items-start ml-0 mt-[135px] overflow-clip relative row-1" data-node-id="I123:786;61:9290" data-name="portfolio (3) 1">
                  <div className="gap-x-[14px] gap-y-[14px] grid grid-cols-[repeat(3,minmax(0,1fr))] grid-rows-[repeat(2,minmax(0,1fr))] h-[982px] leading-[0] overflow-clip relative shrink-0 w-[1122px]" data-node-id="I123:786;61:9291" data-name="portfolio (8) 1">
                    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid justify-self-stretch place-items-start relative self-stretch shrink-0" data-node-id="I123:786;61:9292" data-name="Clip path group">
                      <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="I123:786;61:9295" data-name="Group">
                        <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="I123:786;61:9296" data-name="Group">
                          <div className="col-1 h-[484.004px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0.001px_-0.002px] mask-size-[364.667px_484px] ml-0 mt-0 relative row-1 w-[364.67px]" data-node-id="I123:786;61:9297" style={{ maskImage: `url("${imgRectangle193}")` }} data-name="Rectangle">
                            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                              <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle194} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid justify-self-stretch place-items-start relative self-stretch shrink-0" data-node-id="I123:786;61:9298" data-name="Clip path group">
                      <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[33.75%] mt-0 place-items-start relative row-1" data-node-id="I123:786;61:9301" data-name="Group">
                        <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[33.75%] mt-0 place-items-start relative row-1" data-node-id="I123:786;61:9302" data-name="Group">
                          <div className="col-1 h-[484.004px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0.012px_-0.002px] mask-size-[364.667px_484px] ml-[33.75%] mt-0 relative row-1 w-[364.99px]" data-node-id="I123:786;61:9303" style={{ maskImage: `url("${imgRectangle195}")` }} data-name="Rectangle">
                            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                              <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle196} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid justify-self-stretch place-items-start relative self-stretch shrink-0" data-node-id="I123:786;61:9304" data-name="Clip path group">
                      <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[67.44%] mt-0 place-items-start relative row-1" data-node-id="I123:786;61:9307" data-name="Group">
                        <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[67.44%] mt-0 place-items-start relative row-1" data-node-id="I123:786;61:9308" data-name="Group">
                          <div className="col-1 h-[484.375px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0.625px_-0.002px] mask-size-[364.667px_484px] ml-[67.44%] mt-0 relative row-1 w-[365.291px]" data-node-id="I123:786;61:9309" style={{ maskImage: `url("${imgRectangle197}")` }} data-name="Rectangle">
                            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                              <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle198} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid justify-self-stretch place-items-start relative self-stretch shrink-0" data-node-id="I123:786;61:9310" data-name="Clip path group">
                      <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-[50.7%] place-items-start relative row-1" data-node-id="I123:786;61:9313" data-name="Group">
                        <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-[50.7%] place-items-start relative row-1" data-node-id="I123:786;61:9314" data-name="Group">
                          <div className="col-1 h-[484.103px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0.102px] mask-size-[364.667px_484px] ml-0 mt-[50.7%] relative row-1 w-[364.99px]" data-node-id="I123:786;61:9315" style={{ maskImage: `url("${imgRectangle199}")` }} data-name="Rectangle">
                            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                              <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle200} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid justify-self-stretch place-items-start relative self-stretch shrink-0" data-node-id="I123:786;61:9316" data-name="Clip path group">
                      <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[33.75%] mt-[50.7%] place-items-start relative row-1" data-node-id="I123:786;61:9319" data-name="Group">
                        <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[33.75%] mt-[50.7%] place-items-start relative row-1" data-node-id="I123:786;61:9320" data-name="Group">
                          <div className="col-1 h-[484.103px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-0.002px_0.102px] mask-size-[364.667px_484px] ml-[33.75%] mt-[50.7%] relative row-1 w-[365.286px]" data-node-id="I123:786;61:9321" style={{ maskImage: `url("${imgRectangle201}")` }} data-name="Rectangle">
                            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                              <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle202} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0" data-node-id="I123:786;61:9322">
                <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="I123:786;61:9323">
                  <p className="[word-break:break-word] col-1 font-['Poppins:ExtraBold'] leading-[normal] ml-0 mt-0 not-italic relative row-1 text-[#f9dd8a] text-[90px] tracking-[2.7px] w-[880px]" data-node-id="I123:786;61:9324">{`11 `}</p>
                  <div className="bg-[#ffe7a2] col-1 h-[22px] ml-[95px] mt-[68.62px] relative row-1 w-[225px]" data-node-id="I123:786;61:9325" />
                  <div className="[word-break:break-word] col-1 font-['Times_New_Roman:Italic'] h-[68px] ml-[97px] mt-[35px] not-italic relative row-1 text-[#223956] text-[30px] tracking-[0.9px] w-[464px] whitespace-pre-wrap" data-node-id="I123:786;61:9326">
                    <p className="leading-[30px] mb-0">{`Post de Divulgação - `}</p>
                    <p className="font-['Times_New_Roman:Bold_Italic'] leading-[30px]">{`Marca “Ubun3” `}</p>
                  </div>
                </div>
                <div className="col-1 gap-x-[14px] gap-y-[14px] grid-cols-[repeat(3,fit-content(100%))] grid-rows-[repeat(2,fit-content(100%))] inline-grid ml-0 mt-[135px] overflow-clip relative row-1" data-node-id="I123:786;61:9327" data-name="portfolio (3) 1">
                  <div className="h-[470px] relative shrink-0 w-[380px]" data-node-id="I123:786;61:9328" data-name="Rectangle">
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle203} />
                    </div>
                  </div>
                  <div className="h-[470px] relative shrink-0 w-[380px]" data-node-id="I123:786;61:9329" data-name="Rectangle">
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle204} />
                    </div>
                  </div>
                  <div className="h-[470px] relative shrink-0 w-[380px]" data-node-id="I123:786;61:9330" data-name="Rectangle">
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle205} />
                    </div>
                  </div>
                  <div className="h-[470px] relative shrink-0 w-[380px]" data-node-id="I123:786;61:9331" data-name="Rectangle">
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle205} />
                    </div>
                  </div>
                  <div className="h-[470px] relative shrink-0 w-[380px]" data-node-id="I123:786;61:9332" data-name="Rectangle">
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle206} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0" data-node-id="I123:786;61:9333">
                <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="I123:786;61:9334">
                  <p className="[word-break:break-word] col-1 font-['Poppins:ExtraBold'] leading-[normal] ml-0 mt-0 not-italic relative row-1 text-[#f9dd8a] text-[90px] tracking-[2.7px] w-[880px]" data-node-id="I123:786;61:9335">{`12 `}</p>
                  <div className="bg-[#ffe7a2] col-1 h-[22px] ml-[115px] mt-[68.62px] relative row-1 w-[309px]" data-node-id="I123:786;61:9336" />
                  <div className="[word-break:break-word] col-1 font-['Times_New_Roman:Italic'] h-[68px] ml-[117px] mt-[35px] not-italic relative row-1 text-[#223956] text-[30px] tracking-[0.9px] w-[464px] whitespace-pre-wrap" data-node-id="I123:786;61:9337">
                    <p className="leading-[30px] mb-0">{`Post de Divulgação - `}</p>
                    <p className="font-['Times_New_Roman:Bold_Italic'] leading-[30px]">{`Marca “Voz em Valor” `}</p>
                  </div>
                </div>
                <div className="col-1 content-stretch flex flex-col items-start ml-0 mt-[134.62px] overflow-clip relative row-1 w-[1182px]" data-node-id="I123:786;61:9338" data-name="portfolio (3) 1">
                  <div className="content-stretch flex gap-[14px] items-center leading-[0] overflow-clip relative shrink-0 w-full" data-node-id="I123:786;61:9339" data-name="portfolio (10) 1">
                    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0" data-node-id="I123:786;61:9340" data-name="Group">
                      <div className="col-1 h-[468px] ml-0 mt-0 relative row-1 w-[374.333px]" data-node-id="I123:786;61:9341" data-name="Rectangle">
                        <div className="absolute inset-0 overflow-hidden pointer-events-none">
                          <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle207} />
                        </div>
                      </div>
                    </div>
                    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0" data-node-id="I123:786;61:9342" data-name="Group">
                      <div className="col-1 h-[468px] ml-0 mt-0 relative row-1 w-[374.333px]" data-node-id="I123:786;61:9343" data-name="Rectangle">
                        <div className="absolute inset-0 overflow-hidden pointer-events-none">
                          <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle208} />
                        </div>
                      </div>
                    </div>
                    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0" data-node-id="I123:786;61:9344" data-name="Group">
                      <div className="col-1 h-[468px] ml-0 mt-0 relative row-1 w-[374.333px]" data-node-id="I123:786;61:9345" data-name="Rectangle">
                        <div className="absolute inset-0 overflow-hidden pointer-events-none">
                          <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle209} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0" data-node-id="I123:786;61:9346">
                <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="I123:786;61:9347">
                  <p className="[word-break:break-word] col-1 font-['Poppins:ExtraBold'] leading-[normal] ml-0 mt-0 not-italic relative row-1 text-[#f9dd8a] text-[90px] tracking-[2.7px] w-[880px]" data-node-id="I123:786;61:9348">{`13 `}</p>
                  <div className="bg-[#ffe7a2] col-1 h-[22px] ml-[115px] mt-[68.62px] relative row-1 w-[309px]" data-node-id="I123:786;61:9349" />
                  <div className="[word-break:break-word] col-1 font-['Times_New_Roman:Italic'] h-[68px] ml-[117px] mt-[35px] not-italic relative row-1 text-[#223956] text-[30px] tracking-[0.9px] w-[464px] whitespace-pre-wrap" data-node-id="I123:786;61:9350">
                    <p className="leading-[30px] mb-0">{`Post de Divulgação - `}</p>
                    <p className="font-['Times_New_Roman:Bold_Italic'] leading-[30px]">Marca “Ubun3”</p>
                  </div>
                </div>
                <div className="col-1 content-stretch flex items-center ml-0 mt-[135px] overflow-clip relative row-1" data-node-id="I123:786;61:9351" data-name="portfolio (3) 1">
                  <div className="gap-x-[14px] gap-y-[14px] grid-cols-[repeat(2,fit-content(100%))] grid-rows-[repeat(2,fit-content(100%))] inline-grid leading-[0] overflow-clip relative shrink-0" data-node-id="I123:786;61:9352" data-name="portfolio (11) 1">
                    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid justify-self-start place-items-start relative self-start shrink-0" data-node-id="I123:786;61:9353" data-name="Clip path group">
                      <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="I123:786;61:9356" data-name="Group">
                        <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="I123:786;61:9357" data-name="Group">
                          <div className="col-1 h-[441.681px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[349.251px_441.684px] ml-0 mt-0 relative row-1 w-[349.403px]" data-node-id="I123:786;61:9358" style={{ maskImage: `url("${imgRectangle210}")` }} data-name="Rectangle">
                            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                              <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle211} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid justify-self-start place-items-start relative self-start shrink-0" data-node-id="I123:786;61:9359" data-name="Clip path group">
                      <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[50.98%] mt-[-0.45%] place-items-start relative row-1" data-node-id="I123:786;61:9362" data-name="Group">
                        <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[50.98%] mt-[-0.45%] place-items-start relative row-1" data-node-id="I123:786;61:9363" data-name="Group">
                          <div className="col-1 h-[449.663px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-0.001px_4.064px] mask-size-[349.251px_441.684px] ml-[50.98%] mt-[-0.45%] relative row-1 w-[355.379px]" data-node-id="I123:786;61:9364" style={{ maskImage: `url("${imgRectangle212}")` }} data-name="Rectangle">
                            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                              <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle213} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid justify-self-start place-items-start relative self-start shrink-0" data-node-id="I123:786;61:9365" data-name="Clip path group">
                      <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[-0.66%] mt-[50.72%] place-items-start relative row-1" data-node-id="I123:786;61:9368" data-name="Group">
                        <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[-0.66%] mt-[50.72%] place-items-start relative row-1" data-node-id="I123:786;61:9369" data-name="Group">
                          <div className="col-1 h-[442.659px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[4.672px_0.559px] mask-size-[349.251px_441.684px] ml-[-0.66%] mt-[50.72%] relative row-1 w-[358.006px]" data-node-id="I123:786;61:9370" style={{ maskImage: `url("${imgRectangle214}")` }} data-name="Rectangle">
                            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                              <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle215} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid justify-self-start place-items-start relative self-start shrink-0" data-node-id="I123:786;61:9371" data-name="Clip path group">
                      <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[50.28%] mt-[50.72%] place-items-start relative row-1" data-node-id="I123:786;61:9374" data-name="Group">
                        <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[50.28%] mt-[50.72%] place-items-start relative row-1" data-node-id="I123:786;61:9375" data-name="Group">
                          <div className="col-1 h-[442.659px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[4.978px_0.559px] mask-size-[349.251px_441.684px] ml-[50.28%] mt-[50.72%] relative row-1 w-[358.906px]" data-node-id="I123:786;61:9376" style={{ maskImage: `url("${imgRectangle216}")` }} data-name="Rectangle">
                            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                              <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle217} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0" data-node-id="I123:786;61:9377">
                <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="I123:786;61:9378">
                  <p className="[word-break:break-word] col-1 font-['Poppins:ExtraBold'] leading-[normal] ml-0 mt-0 not-italic relative row-1 text-[#f9dd8a] text-[90px] tracking-[2.7px] w-[880px]" data-node-id="I123:786;61:9379">{`14 `}</p>
                  <div className="bg-[#ffe7a2] col-1 h-[22px] ml-[115px] mt-[68.62px] relative row-1 w-[309px]" data-node-id="I123:786;61:9380" />
                  <div className="[word-break:break-word] col-1 font-['Times_New_Roman:Italic'] h-[68px] ml-[117px] mt-[35px] not-italic relative row-1 text-[#223956] text-[30px] tracking-[0.9px] w-[464px] whitespace-pre-wrap" data-node-id="I123:786;61:9381">
                    <p className="leading-[30px] mb-0">{`Post de Divulgação - `}</p>
                    <p className="font-['Times_New_Roman:Bold_Italic'] leading-[30px]">{`Marca “Inct Infra” `}</p>
                  </div>
                </div>
                <div className="col-1 content-stretch flex items-center ml-0 mt-[135px] overflow-clip relative row-1" data-node-id="I123:786;61:9382" data-name="portfolio (3) 1">
                  <div className="gap-x-[14px] gap-y-[14px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(2,minmax(0,1fr))] h-[897px] leading-[0] overflow-clip relative shrink-0 w-[723px]" data-node-id="I123:786;61:9383" data-name="portfolio (12) 1">
                    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid justify-self-stretch place-items-start relative self-stretch shrink-0" data-node-id="I123:786;61:9384" data-name="Clip path group">
                      <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="I123:786;61:9387" data-name="Group">
                        <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="I123:786;61:9388" data-name="Group">
                          <div className="col-1 h-[441.5px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[354.5px_441.5px] ml-0 mt-0 relative row-1 w-[354.501px]" data-node-id="I123:786;61:9389" style={{ maskImage: `url("${imgRectangle218}")` }} data-name="Rectangle">
                            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                              <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle219} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid justify-self-stretch place-items-start relative self-stretch shrink-0" data-node-id="I123:786;61:9390" data-name="Clip path group">
                      <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[50.91%] mt-[-0.42%] place-items-start relative row-1" data-node-id="I123:786;61:9393" data-name="Group">
                        <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[50.91%] mt-[-0.42%] place-items-start relative row-1" data-node-id="I123:786;61:9394" data-name="Group">
                          <div className="col-1 h-[448.564px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0.407px_3.738px] mask-size-[354.5px_441.5px] ml-[50.91%] mt-[-0.42%] relative row-1 w-[354.945px]" data-node-id="I123:786;61:9395" style={{ maskImage: `url("${imgRectangle220}")` }} data-name="Rectangle">
                            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                              <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle221} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid justify-self-stretch place-items-start relative self-stretch shrink-0" data-node-id="I123:786;61:9396" data-name="Clip path group">
                      <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-[50.77%] place-items-start relative row-1" data-node-id="I123:786;61:9399" data-name="Group">
                        <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-[50.77%] place-items-start relative row-1" data-node-id="I123:786;61:9400" data-name="Group">
                          <div className="col-1 h-[442.145px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0.119px] mask-size-[354.5px_441.5px] ml-0 mt-[50.77%] relative row-1 w-[354.501px]" data-node-id="I123:786;61:9401" style={{ maskImage: `url("${imgRectangle222}")` }} data-name="Rectangle">
                            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                              <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle221} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid justify-self-stretch place-items-start relative self-stretch shrink-0" data-node-id="I123:786;61:9402" data-name="Group">
                      <div className="col-1 h-[441.5px] ml-[50.97%] mt-[50.78%] relative row-1 w-[354.5px]" data-node-id="I123:786;61:9403" data-name="Rectangle">
                        <div className="absolute inset-0 overflow-hidden pointer-events-none">
                          <img loading="lazy" decoding="async" alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle223} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute contents left-[81px] top-[202px]" data-node-id="I123:786;61:9480">
              <div className="absolute bg-[#e3f2ff] h-[72px] left-[85px] top-[215px] w-[894px]" data-node-id="I123:786;61:9481" />
              <div className="absolute bg-[#b7d9fe] h-[74px] left-[977px] top-[215px] w-[4px]" data-node-id="I123:786;61:9482" />
              <div className="absolute left-[975px] size-[8px] top-[287px]" data-node-id="I123:786;61:9483">
                <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
              </div>
              <div className="absolute flex h-[74px] items-center justify-center left-[83px] top-[213px] w-[4px]" data-node-id="I123:786;61:9484">
                <div className="flex-none rotate-180">
                  <div className="bg-[#b7d9fe] h-[74px] relative w-[4px]" />
                </div>
              </div>
              <div className="absolute flex items-center justify-center left-[81px] size-[8px] top-[207px]" data-node-id="I123:786;61:9485">
                <div className="flex-none rotate-180">
                  <div className="relative size-[8px]">
                    <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] absolute font-['Poppins:ExtraBold'] h-[78px] leading-[normal] left-[103px] not-italic text-[#223956] text-[60px] top-[202px] tracking-[1.8px] w-[880px]" data-node-id="I123:786;61:9486">
                Design para Redes Sociais
              </p>
            </div>
            <div className="absolute bg-[#223956] h-[112px] left-0 overflow-clip top-0 w-[1440px]" data-node-id="I123:786;61:12230">
              <div className="absolute bg-[#f7f6d8] h-[107px] left-[60px] rounded-tl-[20px] rounded-tr-[20px] top-[21px] w-[561px]" data-node-id="I123:786;61:12231" />
              <div className="[word-break:break-word] absolute content-stretch flex gap-[50px] h-[60px] items-center justify-center left-[55px] not-italic right-[47px] text-[35px] top-[37px] whitespace-nowrap" data-node-id="I123:786;61:12232">
                <p className="font-['Poppins:ExtraBold'] leading-[normal] relative shrink-0 text-[#223956] tracking-[1.05px]" data-node-id="I123:786;61:12233">
                  Design para Redes Sociais
                </p>
                <button type="button" onClick={() => document.getElementById("uiux-projects")?.scrollIntoView({ behavior: "smooth" })} className="block cursor-pointer font-['Poppins:Medium'] leading-[0] relative shrink-0 text-[#f7f6d8] text-left transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f7f6d8]" data-node-id="I123:786;61:12234">
                  <p className="leading-[normal]">{`UI/UX & Desenvolvimento de Aplicações`}</p>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div id="uiux-projects" className="h-[6372px] relative shrink-0 w-full" data-node-id="123:787">
        <Desktop11Variant3 className="absolute bg-[#f7f6d8] h-[6372px] left-0 overflow-x-clip overflow-y-auto top-0 w-[1440px]" />
      </div>
    </div>
  );
}

const DESIGN_WIDTH = 1440;
const DESIGN_HEIGHT = 25690;

export default function App() {
  const [scale, setScale] = React.useState(() =>
    typeof window === "undefined" ? 1 : Math.min(1, window.innerWidth / DESIGN_WIDTH),
  );

  React.useEffect(() => {
    const updateScale = () => setScale(Math.min(1, window.innerWidth / DESIGN_WIDTH));
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, []);

  return (
    <main className="design-viewport" style={{ height: DESIGN_HEIGHT * scale }}>
      <div
        className="design-canvas"
        style={{
          width: DESIGN_WIDTH,
          height: DESIGN_HEIGHT,
          transform: `scale(${scale})`,
        }}
      >
        <Frame20Design />
      </div>
    </main>
  );
}
