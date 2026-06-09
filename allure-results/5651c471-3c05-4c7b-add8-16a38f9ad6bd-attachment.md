# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: guestuser.spec.js >> Validate the UI of Movies page
- Location: tests\guestuser.spec.js:64:5

# Error details

```
ReferenceError: moviesTab is not defined
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e2]:
    - generic [ref=e3]:
      - generic [ref=e8]:
        - img "header_logo" [ref=e11] [cursor=pointer]
        - generic [ref=e12]:
          - generic [ref=e13]:
            - button "Home" [ref=e14] [cursor=pointer]: Home
            - button "Sports" [ref=e15] [cursor=pointer]: Sports
            - button "Movies" [ref=e16] [cursor=pointer]: Movies
            - button "FREE OTTs" [ref=e17] [cursor=pointer]: FREE OTTs
            - button "Web Series" [ref=e18] [cursor=pointer]: Web Series
          - img "subscribe_img" [ref=e20] [cursor=pointer]
        - generic [ref=e21]:
          - generic [ref=e22] [cursor=pointer]:
            - img "add to bingelist" [ref=e23]
            - generic [ref=e24]: Bingelist
          - generic [ref=e25]:
            - generic [ref=e27] [cursor=pointer]:
              - img "search_icon" [ref=e28]
              - generic [ref=e29]: SEARCH
            - img "profile_icon" [ref=e33] [cursor=pointer]
      - main [ref=e34]
    - generic [ref=e36]:
      - generic [ref=e38]:
        - generic [ref=e40]:
          - img [ref=e44] [cursor=pointer]
          - img [ref=e48] [cursor=pointer]
          - generic [ref=e51]:
            - img "img" [ref=e52] [cursor=pointer]
            - button "PlayWatch Now" [active] [ref=e55] [cursor=pointer]:
              - img "Play" [ref=e56]
              - text: Watch Now
            - img "partner_logo" [ref=e58] [cursor=pointer]
          - img [ref=e62] [cursor=pointer]
          - img [ref=e66] [cursor=pointer]
          - img [ref=e70] [cursor=pointer]
          - img [ref=e74] [cursor=pointer]
          - img [ref=e78] [cursor=pointer]
          - img [ref=e82] [cursor=pointer]
          - img [ref=e86] [cursor=pointer]
          - img [ref=e90] [cursor=pointer]
          - img [ref=e94] [cursor=pointer]
          - img [ref=e98] [cursor=pointer]
          - img [ref=e102] [cursor=pointer]
          - generic [ref=e105]:
            - img [ref=e106] [cursor=pointer]
            - button [ref=e109] [cursor=pointer]:
              - img [ref=e110]
              - text: Watch Now
            - img [ref=e112] [cursor=pointer]
          - img [ref=e116] [cursor=pointer]
          - img [ref=e120] [cursor=pointer]
          - img [ref=e124] [cursor=pointer]
          - img [ref=e128] [cursor=pointer]
          - img [ref=e132] [cursor=pointer]
          - img [ref=e136] [cursor=pointer]
          - img [ref=e140] [cursor=pointer]
          - img [ref=e144] [cursor=pointer]
          - img [ref=e148] [cursor=pointer]
          - img [ref=e152] [cursor=pointer]
          - img [ref=e156] [cursor=pointer]
        - list [ref=e157]:
          - listitem:
            - button "• 1" [ref=e158] [cursor=pointer]
          - listitem:
            - button "• 2" [ref=e159] [cursor=pointer]
          - listitem:
            - button "• 3" [ref=e160] [cursor=pointer]
          - listitem:
            - button "• 4" [ref=e161] [cursor=pointer]
          - listitem:
            - button "• 5" [ref=e162] [cursor=pointer]
          - listitem:
            - button "• 6" [ref=e163] [cursor=pointer]
          - listitem:
            - button "• 7" [ref=e164] [cursor=pointer]
          - listitem:
            - button "• 8" [ref=e165] [cursor=pointer]
          - listitem:
            - button "• 9" [ref=e166] [cursor=pointer]
          - listitem:
            - button "• 10" [ref=e167] [cursor=pointer]
          - listitem:
            - button "• 11" [ref=e168] [cursor=pointer]
          - listitem:
            - button "• 12" [ref=e169] [cursor=pointer]
      - generic [ref=e170]:
        - generic [ref=e171]:
          - heading "Latest Releases View All" [level=2] [ref=e173]:
            - generic [ref=e174] [cursor=pointer]: Latest Releases
            - generic [ref=e176] [cursor=pointer]: View All
          - generic [ref=e178]:
            - generic [ref=e180]:
              - generic [ref=e183] [cursor=pointer]:
                - generic [ref=e184]:
                  - generic [ref=e185]:
                    - img "img" [ref=e186]
                    - img "partner_logo" [ref=e187]
                  - heading "Brothers and Sisters" [level=5] [ref=e189]
                - generic [ref=e190]:
                  - generic:
                    - paragraph
                    - paragraph
                  - generic [ref=e191]:
                    - button "Episodes" [ref=e192]
                    - button "share_icon" [ref=e193]:
                      - img "share_icon" [ref=e194]
              - generic [ref=e197] [cursor=pointer]:
                - generic [ref=e198]:
                  - generic [ref=e199]:
                    - img "img" [ref=e200]
                    - img "partner_logo" [ref=e201]
                  - heading "Hui Gumm Yaadein Ek Doctor, Do Zindagiyaan" [level=5] [ref=e203]
                - generic [ref=e204]:
                  - generic:
                    - paragraph
                    - paragraph
                  - generic [ref=e205]:
                    - button "Episodes" [ref=e206]
                    - button "share_icon" [ref=e207]:
                      - img "share_icon" [ref=e208]
              - generic [ref=e211] [cursor=pointer]:
                - generic [ref=e212]:
                  - generic [ref=e213]:
                    - img "img" [ref=e214]
                    - img "partner_logo" [ref=e215]
                  - heading "Muthu Alias Kaattaan" [level=5] [ref=e217]
                - generic [ref=e218]:
                  - generic:
                    - paragraph
                    - paragraph
                  - generic [ref=e219]:
                    - button "Episodes" [ref=e220]
                    - button "share_icon" [ref=e221]:
                      - img "share_icon" [ref=e222]
              - generic [ref=e225] [cursor=pointer]:
                - generic [ref=e226]:
                  - generic [ref=e227]:
                    - img "img" [ref=e228]
                    - img "partner_logo" [ref=e229]
                  - heading "Late Bloomer" [level=5] [ref=e231]
                - generic [ref=e232]:
                  - generic:
                    - paragraph
                    - paragraph
                  - generic [ref=e233]:
                    - button "Episodes" [ref=e234]
                    - button "share_icon" [ref=e235]:
                      - img "share_icon" [ref=e236]
              - generic [ref=e239] [cursor=pointer]:
                - generic [ref=e240]:
                  - generic [ref=e241]:
                    - img "img" [ref=e242]
                    - img "partner_logo" [ref=e243]
                  - heading "Brooklyn Nine-Nine" [level=5] [ref=e245]
                - generic [ref=e246]:
                  - generic:
                    - paragraph
                    - paragraph
                  - generic [ref=e247]:
                    - button "Episodes" [ref=e248]
                    - button "share_icon" [ref=e249]:
                      - img "share_icon" [ref=e250]
              - generic [ref=e253] [cursor=pointer]:
                - generic [ref=e254]:
                  - generic [ref=e255]:
                    - img "img" [ref=e256]
                    - img "partner_logo" [ref=e257]
                  - heading "The Madison" [level=5] [ref=e259]
                - generic [ref=e260]:
                  - generic:
                    - paragraph
                    - paragraph
                  - generic [ref=e261]:
                    - button "Episodes" [ref=e262]
                    - button "share_icon" [ref=e263]:
                      - img "share_icon" [ref=e264]
              - generic [ref=e267] [cursor=pointer]:
                - generic [ref=e268]:
                  - generic [ref=e269]:
                    - img "img" [ref=e270]
                    - img "partner_logo" [ref=e271]
                  - heading "Puttan De Vapaari" [level=5] [ref=e273]
                - generic [ref=e274]:
                  - generic:
                    - paragraph
                    - paragraph
                  - generic [ref=e275]:
                    - button "Episodes" [ref=e276]
                    - button "share_icon" [ref=e277]:
                      - img "share_icon" [ref=e278]
              - generic [ref=e281] [cursor=pointer]:
                - generic [ref=e282]:
                  - generic [ref=e283]:
                    - img [ref=e284]
                    - img [ref=e285]
                  - heading [level=5] [ref=e287]: Andha Pyaar 2.0
                - generic [ref=e289]:
                  - button [ref=e290]: Episodes
                  - button [ref=e291]:
                    - img [ref=e292]
              - generic [ref=e295] [cursor=pointer]:
                - generic [ref=e296]:
                  - generic [ref=e297]:
                    - img [ref=e298]
                    - img [ref=e299]
                  - heading [level=5] [ref=e301]: Sangamarmar
                - generic [ref=e303]:
                  - button [ref=e304]: Episodes
                  - button [ref=e305]:
                    - img [ref=e306]
              - generic [ref=e309] [cursor=pointer]:
                - generic [ref=e310]:
                  - generic [ref=e311]:
                    - img [ref=e312]
                    - img [ref=e313]
                  - heading [level=5] [ref=e315]: Scrubs
                - generic [ref=e317]:
                  - button [ref=e318]: Episodes
                  - button [ref=e319]:
                    - img [ref=e320]
            - button "Next" [ref=e321] [cursor=pointer]
        - generic [ref=e322]:
          - heading "Your Bingelist View All" [level=2] [ref=e324]:
            - generic [ref=e325] [cursor=pointer]: Your Bingelist
            - generic [ref=e327] [cursor=pointer]: View All
          - generic [ref=e329]:
            - generic [ref=e331]:
              - generic [ref=e334] [cursor=pointer]:
                - generic [ref=e335]:
                  - generic [ref=e336]:
                    - img "img" [ref=e337]
                    - img "partner_logo" [ref=e338]
                  - heading "The Waking of a Nation" [level=5] [ref=e340]
                - generic [ref=e341]:
                  - generic:
                    - paragraph
                    - paragraph
                  - generic [ref=e342]:
                    - button "Episodes" [ref=e343]
                    - button "share_icon" [ref=e344]:
                      - img "share_icon" [ref=e345]
              - generic [ref=e348] [cursor=pointer]:
                - generic [ref=e349]:
                  - generic [ref=e350]:
                    - img "img" [ref=e351]
                    - img "partner_logo" [ref=e352]
                  - img [ref=e353]
                  - heading "Taj" [level=5] [ref=e355]
                - generic [ref=e356]:
                  - generic:
                    - paragraph
                    - paragraph
                  - generic [ref=e357]:
                    - button "Episodes" [ref=e358]
                    - button "share_icon" [ref=e359]:
                      - img "share_icon" [ref=e360]
              - generic [ref=e363] [cursor=pointer]:
                - generic [ref=e364]:
                  - generic [ref=e365]:
                    - img "img" [ref=e366]
                    - img "partner_logo" [ref=e367]
                  - heading "Undekhi" [level=5] [ref=e369]
                - generic [ref=e370]:
                  - generic:
                    - paragraph
                    - paragraph
                  - generic [ref=e371]:
                    - button "Episodes" [ref=e372]
                    - button "share_icon" [ref=e373]:
                      - img "share_icon" [ref=e374]
              - generic [ref=e377] [cursor=pointer]:
                - generic [ref=e378]:
                  - generic [ref=e379]:
                    - img "img" [ref=e380]
                    - img "partner_logo" [ref=e381]
                  - heading "Shekhar Home" [level=5] [ref=e383]
                - generic [ref=e384]:
                  - generic:
                    - paragraph
                    - paragraph
                  - generic [ref=e385]:
                    - button "Episodes" [ref=e386]
                    - button "share_icon" [ref=e387]:
                      - img "share_icon" [ref=e388]
              - generic [ref=e391] [cursor=pointer]:
                - generic [ref=e392]:
                  - generic [ref=e393]:
                    - img "img" [ref=e394]
                    - img "partner_logo" [ref=e395]
                  - heading "Pill" [level=5] [ref=e397]
                - generic [ref=e398]:
                  - generic:
                    - paragraph
                    - paragraph
                  - generic [ref=e399]:
                    - button "Episodes" [ref=e400]
                    - button "share_icon" [ref=e401]:
                      - img "share_icon" [ref=e402]
              - generic [ref=e405] [cursor=pointer]:
                - generic [ref=e406]:
                  - generic [ref=e407]:
                    - img "img" [ref=e408]
                    - img "partner_logo" [ref=e409]
                  - heading "Watchmen" [level=5] [ref=e411]
                - generic [ref=e412]:
                  - generic:
                    - paragraph
                    - paragraph
                  - generic [ref=e413]:
                    - button "Episodes" [ref=e414]
                    - button "share_icon" [ref=e415]:
                      - img "share_icon" [ref=e416]
              - generic [ref=e419] [cursor=pointer]:
                - generic [ref=e420]:
                  - generic [ref=e421]:
                    - img "img" [ref=e422]
                    - img "partner_logo" [ref=e423]
                  - img [ref=e424]
                  - heading "Mithya" [level=5] [ref=e426]
                - generic [ref=e427]:
                  - generic:
                    - paragraph
                    - paragraph
                  - generic [ref=e428]:
                    - button "Episodes" [ref=e429]
                    - button "share_icon" [ref=e430]:
                      - img "share_icon" [ref=e431]
              - generic [ref=e434] [cursor=pointer]:
                - generic [ref=e435]:
                  - generic [ref=e436]:
                    - img [ref=e437]
                    - img [ref=e438]
                  - heading [level=5] [ref=e440]: Love Under Construction
                - generic [ref=e442]:
                  - button [ref=e443]: Episodes
                  - button [ref=e444]:
                    - img [ref=e445]
              - generic [ref=e448] [cursor=pointer]:
                - generic [ref=e449]:
                  - generic [ref=e450]:
                    - img [ref=e451]
                    - img [ref=e452]
                  - heading [level=5] [ref=e454]: Euphoria
                - generic [ref=e456]:
                  - button [ref=e457]: Episodes
                  - button [ref=e458]:
                    - img [ref=e459]
              - generic [ref=e462] [cursor=pointer]:
                - generic [ref=e463]:
                  - generic [ref=e464]:
                    - img [ref=e465]
                    - img [ref=e466]
                  - heading [level=5] [ref=e468]: Rafuchakkar
                - generic [ref=e470]:
                  - button [ref=e471]: Episodes
                  - button [ref=e472]:
                    - img [ref=e473]
            - button "Next" [ref=e474] [cursor=pointer]
        - generic [ref=e475]:
          - heading "Stress Busters View All" [level=2] [ref=e477]:
            - generic [ref=e478] [cursor=pointer]: Stress Busters
            - generic [ref=e480] [cursor=pointer]: View All
          - generic [ref=e482]:
            - generic [ref=e484]:
              - generic [ref=e487] [cursor=pointer]:
                - generic [ref=e488]:
                  - generic [ref=e489]:
                    - img "img" [ref=e490]
                    - img "partner_logo" [ref=e491]
                  - img [ref=e492]
                  - heading "The Aam Aadmi Family" [level=5] [ref=e494]
                - generic [ref=e495]:
                  - generic:
                    - paragraph
                    - paragraph
                  - generic [ref=e496]:
                    - button "Episodes" [ref=e497]
                    - button "share_icon" [ref=e498]:
                      - img "share_icon" [ref=e499]
              - generic [ref=e502] [cursor=pointer]:
                - generic [ref=e503]:
                  - generic [ref=e504]:
                    - img "img" [ref=e505]
                    - img "partner_logo" [ref=e506]
                  - img [ref=e507]
                  - heading "Sunflower" [level=5] [ref=e509]
                - generic [ref=e510]:
                  - generic:
                    - paragraph
                    - paragraph
                  - generic [ref=e511]:
                    - button "Episodes" [ref=e512]
                    - button "share_icon" [ref=e513]:
                      - img "share_icon" [ref=e514]
              - generic [ref=e517] [cursor=pointer]:
                - generic [ref=e518]:
                  - generic [ref=e519]:
                    - img "img" [ref=e520]
                    - img "partner_logo" [ref=e521]
                  - heading "Gullak" [level=5] [ref=e523]
                - generic [ref=e524]:
                  - generic:
                    - paragraph
                    - paragraph
                  - generic [ref=e525]:
                    - button "Episodes" [ref=e526]
                    - button "share_icon" [ref=e527]:
                      - img "share_icon" [ref=e528]
              - generic [ref=e531] [cursor=pointer]:
                - generic [ref=e532]:
                  - generic [ref=e533]:
                    - img "img" [ref=e534]
                    - img "partner_logo" [ref=e535]
                  - heading "The Office" [level=5] [ref=e537]
                - generic [ref=e538]:
                  - generic:
                    - paragraph
                    - paragraph
                  - generic [ref=e539]:
                    - button "Episodes" [ref=e540]
                    - button "share_icon" [ref=e541]:
                      - img "share_icon" [ref=e542]
              - generic [ref=e545] [cursor=pointer]:
                - generic [ref=e546]:
                  - generic [ref=e547]:
                    - img "img" [ref=e548]
                    - img "partner_logo" [ref=e549]
                  - heading "Cubicles" [level=5] [ref=e551]
                - generic [ref=e552]:
                  - generic:
                    - paragraph
                    - paragraph
                  - generic [ref=e553]:
                    - button "Episodes" [ref=e554]
                    - button "share_icon" [ref=e555]:
                      - img "share_icon" [ref=e556]
              - generic [ref=e559] [cursor=pointer]:
                - generic [ref=e560]:
                  - generic [ref=e561]:
                    - img "img" [ref=e562]
                    - img "partner_logo" [ref=e563]
                  - heading "Nagendran's Honeymoons" [level=5] [ref=e565]
                - generic [ref=e566]:
                  - generic:
                    - paragraph
                    - paragraph
                  - generic [ref=e567]:
                    - button "Episodes" [ref=e568]
                    - button "share_icon" [ref=e569]:
                      - img "share_icon" [ref=e570]
              - generic [ref=e573] [cursor=pointer]:
                - generic [ref=e574]:
                  - generic [ref=e575]:
                    - img "img" [ref=e576]
                    - img "partner_logo" [ref=e577]
                  - img [ref=e578]
                  - heading "Pyaar Testing" [level=5] [ref=e580]
                - generic [ref=e581]:
                  - generic:
                    - paragraph
                    - paragraph
                  - generic [ref=e582]:
                    - button "Episodes" [ref=e583]
                    - button "share_icon" [ref=e584]:
                      - img "share_icon" [ref=e585]
              - generic [ref=e588] [cursor=pointer]:
                - generic [ref=e589]:
                  - generic [ref=e590]:
                    - img [ref=e591]
                    - img [ref=e592]
                  - heading [level=5] [ref=e594]: 30 Rock
                - generic [ref=e596]:
                  - button [ref=e597]: Episodes
                  - button [ref=e598]:
                    - img [ref=e599]
              - generic [ref=e602] [cursor=pointer]:
                - generic [ref=e603]:
                  - generic [ref=e604]:
                    - img [ref=e605]
                    - img [ref=e606]
                  - img [ref=e607]
                  - heading [level=5] [ref=e609]: Kaun Banegi Shikharwati
                - generic [ref=e611]:
                  - button [ref=e612]: Episodes
                  - button [ref=e613]:
                    - img [ref=e614]
              - generic [ref=e617] [cursor=pointer]:
                - generic [ref=e618]:
                  - generic [ref=e619]:
                    - img [ref=e620]
                    - img [ref=e621]
                  - heading [level=5] [ref=e623]: Chutney Sambar
                - generic [ref=e625]:
                  - button [ref=e626]: Episodes
                  - button [ref=e627]:
                    - img [ref=e628]
            - button "Next" [ref=e629] [cursor=pointer]
        - generic [ref=e630]:
          - heading "Best of English Originals View All" [level=2] [ref=e632]:
            - generic [ref=e633] [cursor=pointer]: Best of English Originals
            - generic [ref=e635] [cursor=pointer]: View All
          - generic [ref=e637]:
            - generic [ref=e639]:
              - generic [ref=e642] [cursor=pointer]:
                - generic [ref=e643]:
                  - generic [ref=e644]:
                    - img "img" [ref=e645]
                    - img "partner_logo" [ref=e646]
                  - heading "Peacemaker" [level=5] [ref=e648]
                - generic [ref=e649]:
                  - generic:
                    - paragraph
                    - paragraph
                  - generic [ref=e650]:
                    - button "Episodes" [ref=e651]
                    - button "share_icon" [ref=e652]:
                      - img "share_icon" [ref=e653]
              - generic [ref=e656] [cursor=pointer]:
                - generic [ref=e657]:
                  - generic [ref=e658]:
                    - img "img" [ref=e659]
                    - img "partner_logo" [ref=e660]
                  - heading "Spartacus" [level=5] [ref=e662]
                - generic [ref=e663]:
                  - generic:
                    - paragraph
                    - paragraph
                  - generic [ref=e664]:
                    - button "Episodes" [ref=e665]
                    - button "share_icon" [ref=e666]:
                      - img "share_icon" [ref=e667]
              - generic [ref=e670] [cursor=pointer]:
                - generic [ref=e671]:
                  - generic [ref=e672]:
                    - img "img" [ref=e673]
                    - img "partner_logo" [ref=e674]
                  - heading "Secret Invasion" [level=5] [ref=e676]
                - generic [ref=e677]:
                  - generic:
                    - paragraph
                    - paragraph
                  - generic [ref=e678]:
                    - button "Episodes" [ref=e679]
                    - button "share_icon" [ref=e680]:
                      - img "share_icon" [ref=e681]
              - generic [ref=e684] [cursor=pointer]:
                - generic [ref=e685]:
                  - generic [ref=e686]:
                    - img "img" [ref=e687]
                    - img "partner_logo" [ref=e688]
                  - heading "Ms. Marvel" [level=5] [ref=e690]
                - generic [ref=e691]:
                  - generic:
                    - paragraph
                    - paragraph
                  - generic [ref=e692]:
                    - button "Episodes" [ref=e693]
                    - button "share_icon" [ref=e694]:
                      - img "share_icon" [ref=e695]
              - generic [ref=e698] [cursor=pointer]:
                - generic [ref=e699]:
                  - generic [ref=e700]:
                    - img "img" [ref=e701]
                    - img "partner_logo" [ref=e702]
                  - heading "The Good Doctor" [level=5] [ref=e704]
                - generic [ref=e705]:
                  - generic:
                    - paragraph
                    - paragraph
                  - generic [ref=e706]:
                    - button "Episodes" [ref=e707]
                    - button "share_icon" [ref=e708]:
                      - img "share_icon" [ref=e709]
              - generic [ref=e712] [cursor=pointer]:
                - generic [ref=e713]:
                  - generic [ref=e714]:
                    - img "img" [ref=e715]
                    - img "partner_logo" [ref=e716]
                  - heading "Only Murders in the Building" [level=5] [ref=e718]
                - generic [ref=e719]:
                  - generic:
                    - paragraph
                    - paragraph
                  - generic [ref=e720]:
                    - button "Episodes" [ref=e721]
                    - button "share_icon" [ref=e722]:
                      - img "share_icon" [ref=e723]
              - generic [ref=e726] [cursor=pointer]:
                - generic [ref=e727]:
                  - generic [ref=e728]:
                    - img "img" [ref=e729]
                    - img "partner_logo" [ref=e730]
                  - heading "WandaVision" [level=5] [ref=e732]
                - generic [ref=e733]:
                  - generic:
                    - paragraph
                    - paragraph
                  - generic [ref=e734]:
                    - button "Episodes" [ref=e735]
                    - button "share_icon" [ref=e736]:
                      - img "share_icon" [ref=e737]
              - generic [ref=e740] [cursor=pointer]:
                - generic [ref=e741]:
                  - generic [ref=e742]:
                    - img [ref=e743]
                    - img [ref=e744]
                  - heading [level=5] [ref=e746]: Goosebumps
                - generic [ref=e748]:
                  - button [ref=e749]: Episodes
                  - button [ref=e750]:
                    - img [ref=e751]
              - generic [ref=e754] [cursor=pointer]:
                - generic [ref=e755]:
                  - generic [ref=e756]:
                    - img [ref=e757]
                    - img [ref=e758]
                  - heading [level=5] [ref=e760]: Loki
                - generic [ref=e762]:
                  - button [ref=e763]: Episodes
                  - button [ref=e764]:
                    - img [ref=e765]
              - generic [ref=e768] [cursor=pointer]:
                - generic [ref=e769]:
                  - generic [ref=e770]:
                    - img [ref=e771]
                    - img [ref=e772]
                  - heading [level=5] [ref=e774]: "Power Book IV: Force"
                - generic [ref=e776]:
                  - button [ref=e777]: Episodes
                  - button [ref=e778]:
                    - img [ref=e779]
            - button "Next" [ref=e780] [cursor=pointer]
        - generic [ref=e781]:
          - heading "Best of Anime View All" [level=2] [ref=e783]:
            - generic [ref=e784] [cursor=pointer]: Best of Anime
            - generic [ref=e786] [cursor=pointer]: View All
          - generic [ref=e788]:
            - generic [ref=e790]:
              - generic [ref=e793] [cursor=pointer]:
                - generic [ref=e794]:
                  - generic [ref=e795]:
                    - img "img" [ref=e796]
                    - img "partner_logo" [ref=e797]
                  - 'heading "Bleach: Thousand-Year Blood War" [level=5] [ref=e799]'
                - generic [ref=e800]:
                  - generic:
                    - paragraph
                    - paragraph
                  - generic [ref=e801]:
                    - button "Episodes" [ref=e802]
                    - button "share_icon" [ref=e803]:
                      - img "share_icon" [ref=e804]
              - generic [ref=e807] [cursor=pointer]:
                - generic [ref=e808]:
                  - generic [ref=e809]:
                    - img "img" [ref=e810]
                    - img "partner_logo" [ref=e811]
                  - heading "Spy x Family" [level=5] [ref=e813]
                - generic [ref=e814]:
                  - generic:
                    - paragraph
                    - paragraph
                  - generic [ref=e815]:
                    - button "Episodes" [ref=e816]
                    - button "share_icon" [ref=e817]:
                      - img "share_icon" [ref=e818]
              - generic [ref=e821] [cursor=pointer]:
                - generic [ref=e822]:
                  - generic [ref=e823]:
                    - img "img" [ref=e824]
                    - img "partner_logo" [ref=e825]
                  - 'heading "Lord of Vermilion: The Crimson King" [level=5] [ref=e827]'
                - generic [ref=e828]:
                  - generic:
                    - paragraph
                    - paragraph
                  - generic [ref=e829]:
                    - button "Episodes" [ref=e830]
                    - button "share_icon" [ref=e831]:
                      - img "share_icon" [ref=e832]
              - generic [ref=e835] [cursor=pointer]:
                - generic [ref=e836]:
                  - generic [ref=e837]:
                    - img "img" [ref=e838]
                    - img "partner_logo" [ref=e839]
                  - heading "Dark Gathering" [level=5] [ref=e841]
                - generic [ref=e842]:
                  - generic:
                    - paragraph
                    - paragraph
                  - generic [ref=e843]:
                    - button "Episodes" [ref=e844]
                    - button "share_icon" [ref=e845]:
                      - img "share_icon" [ref=e846]
              - generic [ref=e849] [cursor=pointer]:
                - generic [ref=e850]:
                  - generic [ref=e851]:
                    - img "img" [ref=e852]
                    - img "partner_logo" [ref=e853]
                  - heading "Ragna Crimson" [level=5] [ref=e855]
                - generic [ref=e856]:
                  - generic:
                    - paragraph
                    - paragraph
                  - generic [ref=e857]:
                    - button "Episodes" [ref=e858]
                    - button "share_icon" [ref=e859]:
                      - img "share_icon" [ref=e860]
              - generic [ref=e863] [cursor=pointer]:
                - generic [ref=e864]:
                  - generic [ref=e865]:
                    - img "img" [ref=e866]
                    - img "partner_logo" [ref=e867]
                  - heading "Moriarty the Patriot" [level=5] [ref=e869]
                - generic [ref=e870]:
                  - generic:
                    - paragraph
                    - paragraph
                  - generic [ref=e871]:
                    - button "Episodes" [ref=e872]
                    - button "share_icon" [ref=e873]:
                      - img "share_icon" [ref=e874]
              - generic [ref=e877] [cursor=pointer]:
                - generic [ref=e878]:
                  - generic [ref=e879]:
                    - img "img" [ref=e880]
                    - img "partner_logo" [ref=e881]
                  - heading "Mieruko Chan" [level=5] [ref=e883]
                - generic [ref=e884]:
                  - generic:
                    - paragraph
                    - paragraph
                  - generic [ref=e885]:
                    - button "Episodes" [ref=e886]
                    - button "share_icon" [ref=e887]:
                      - img "share_icon" [ref=e888]
              - generic [ref=e891] [cursor=pointer]:
                - generic [ref=e892]:
                  - generic [ref=e893]:
                    - img [ref=e894]
                    - img [ref=e895]
                  - heading [level=5] [ref=e897]: Kemono Jihen
                - generic [ref=e899]:
                  - button [ref=e900]: Episodes
                  - button [ref=e901]:
                    - img [ref=e902]
              - generic [ref=e905] [cursor=pointer]:
                - generic [ref=e906]:
                  - generic [ref=e907]:
                    - img [ref=e908]
                    - img [ref=e909]
                  - heading [level=5] [ref=e911]: Hyouka
                - generic [ref=e913]:
                  - button [ref=e914]: Episodes
                  - button [ref=e915]:
                    - img [ref=e916]
              - generic [ref=e919] [cursor=pointer]:
                - generic [ref=e920]:
                  - generic [ref=e921]:
                    - img [ref=e922]
                    - img [ref=e923]
                  - heading [level=5] [ref=e925]: "Saiyuki Reload: Zeroin"
                - generic [ref=e927]:
                  - button [ref=e928]: Episodes
                  - button [ref=e929]:
                    - img [ref=e930]
            - button "Next" [ref=e931] [cursor=pointer]
    - generic [ref=e932]:
      - generic [ref=e933]:
        - generic [ref=e934]:
          - heading "Watch Vi Movies & TV anywhere anytime" [level=4] [ref=e935]
          - paragraph [ref=e936]:
            - text: Vi Movies and TV (ViMTV) is a one-stop entertainment destination where users can enjoy streaming their favorite content from the best of the OTT apps.
            - text: Copyright © Vi Movies and TV. All Rights Reserved.
            - generic [ref=e937]: Version 1.16.3
        - generic [ref=e940]:
          - generic [ref=e941]:
            - heading "TV app" [level=5] [ref=e942]
            - list [ref=e943]:
              - listitem [ref=e944]:
                - link "android_logo" [ref=e945] [cursor=pointer]:
                  - /url: https://play.google.com/store/apps/details?id=com.vimtv&utm_source=web_footer&utm_medium=web_footer&utm_campaign=web_footer&utm_content=web_footer&utm_term=web_footer
                  - img "android_logo" [ref=e946]
              - listitem [ref=e947]:
                - link "android_logo" [ref=e948] [cursor=pointer]:
                  - /url: https://www.amazon.in/VIBSL-Vi-Movies-and-TV/dp/B0CQRNK35F
                  - img "android_logo" [ref=e949]
              - listitem [ref=e950]:
                - img "android_logo" [ref=e951]
          - generic [ref=e952]:
            - heading "Mobile app" [level=5] [ref=e953]
            - list [ref=e954]:
              - listitem [ref=e955]:
                - link "multidevice_ios_logo" [ref=e956] [cursor=pointer]:
                  - /url: https://vimtv.app.link/kpSFZMY2sFb
                  - img "multidevice_ios_logo" [ref=e957]
              - listitem [ref=e958]:
                - link "multidevice_android_logo" [ref=e959] [cursor=pointer]:
                  - /url: https://vimtv.app.link/DC2U3Pa3sFb
                  - img "multidevice_android_logo" [ref=e960]
      - list [ref=e963]:
        - listitem [ref=e964]:
          - generic [ref=e965] [cursor=pointer]: About Us
        - listitem [ref=e966]:
          - generic [ref=e967] [cursor=pointer]: Terms & Conditions
        - listitem [ref=e968]:
          - generic [ref=e969] [cursor=pointer]: Privacy Policy
        - listitem [ref=e970]:
          - generic [ref=e971] [cursor=pointer]: Grievance
        - listitem [ref=e972]:
          - generic [ref=e973] [cursor=pointer]: FAQ
  - alert [ref=e975]: Latest TV Shows and Web Series - Watch Online on Vi Movies and TV
```

# Test source

```ts
  1   | import { time } from 'node:console';
  2   | import { BasePage } from './BasePage.js';
  3   | import { expect } from '@playwright/test';
  4   | 
  5   | export class ViMoviesPage extends BasePage {
  6   |   constructor(page) {
  7   |     super(page);
  8   |     this.url = 'https://moviesandtv.myvi.in/';
  9   |   }
  10  | 
  11  |   get logoSection() {
  12  |     return this.page.locator('.logo_section');
  13  |   }
  14  | 
  15  |   get searchLink() {
  16  |     return this.page.locator('a').filter({ hasText: 'SEARCH' });
  17  |   }
  18  | 
  19  |   get zee5FirstEpisodeLink() {
  20  |     return this.page.getByRole('heading', { name: 'ZEE5 First Episode Free Shows' }).locator('a');
  21  |   }
  22  | 
  23  |   get backButton() {
  24  |     return this.page.getByRole('img', { name: 'back' });
  25  |   }
  26  | 
  27  |   async open() {
  28  |     await this.goto(this.url);
  29  |   }
  30  | 
  31  |   async clickLogoSection() {
  32  |     await this.logoSection.click();
  33  |   }
  34  | 
  35  |   async navigateToNavItem(name) {
  36  |     await this.clickByRole('button', { name });
  37  |   }
  38  | 
  39  |   async clickSubscribeIcon() {
  40  |     await this.clickByRole('img', { name: 'subscribe_img' });
  41  |   }
  42  | 
  43  |   async clickLeftArrow() {
  44  |     await this.clickByRole('img', { name: 'left arrow' });
  45  |   }
  46  | 
  47  |   async clickAddToBingeList() {
  48  |     await this.clickByRole('img', { name: 'add to bingelist' });
  49  |   }
  50  | 
  51  |   async clickSearchLink() {
  52  |     await this.searchLink.click();
  53  |   }
  54  | 
  55  |   
  56  |   async clickMoviesTab() {
  57  |     await this.ensureNavigationVisible();
  58  | 
  59  |   const MoviesTab = this.page.locator("//*[text()='Movies']").first();
> 60  |   await moviesTab.waitFor({ state: 'visible', timeout: 10000 });
      |   ^ ReferenceError: moviesTab is not defined
  61  |   await expect(moviesTab).toBeVisible();
  62  |   await moviesTab.click();
  63  |   await this.page.waitForLoadState('networkidle');
  64  | }   
  65  |   
  66  | 
  67  | async clickSportsTab() {
  68  |   await this.ensureNavigationVisible();
  69  | 
  70  |   const sportsTab = this.page.locator("//*[text()='Sports']").first();
  71  |   await sportsTab.waitFor({ state: 'visible', timeout: 10000 });
  72  |   await expect(sportsTab).toBeVisible();
  73  |   await sportsTab.click();
  74  |   await this.page.waitForLoadState('networkidle');
  75  | }
  76  | 
  77  |   get firstCarouselCardImage() {
  78  |     return this.page.locator('.slick-slide.slick-active > div > .slider_image').first();
  79  |   }
  80  | 
  81  |   get myBingeListButton() {
  82  |     return this.page.getByRole('button', { name: 'like_iconMy Bingelist' });
  83  |   }
  84  | 
  85  |   get signInButton() {
  86  |     return this.page.getByRole('button', { name: 'Sign In' });
  87  |   }
  88  | 
  89  |   async clickPlayWatchNow() {
  90  |     await this.clickByRole('button', { name: 'PlayWatch Now' });
  91  |   }
  92  | 
  93  |   async clickCarouselDot(label, exact = false) {
  94  |     await this.clickByRole('button', { name: label, exact });
  95  |   }
  96  | 
  97  |   async ensureNavigationVisible() {
  98  |     const homeButton = this.page.getByRole('button', { name: 'Home' });
  99  |     if (await homeButton.count() === 0) {
  100 |       await this.clickLogoSection();
  101 |     }
  102 |   }
  103 | 
  104 |   async validateCarouselOnTab(tabName) {
  105 |     await this.ensureNavigationVisible();
  106 |     await this.navigateToNavItem(tabName);
  107 |     await this.clickPlayWatchNow();
  108 |   }
  109 | 
  110 |   get clickToExplore() {
  111 |     return this.page.getByText('Click to Explore');
  112 |   }
  113 | 
  114 |   async clickExplore() {
  115 |     await this.clickToExplore.scrollIntoViewIfNeeded();
  116 |     await this.clickToExplore.click({ force: true });
  117 |   }
  118 | 
  119 | //   async clickFirstEpisodeFreeShows() {
  120 | //     const link = this.zee5FirstEpisodeLink.first();
  121 | //     await link.scrollIntoViewIfNeeded();
  122 | //     await link.click({ force: true });
  123 | //   }
  124 | 
  125 | async clickFirstEpisodeFreeShows() {
  126 | 
  127 |   const link = this.zee5FirstEpisodeLink.first();
  128 |   await expect(link).toBeVisible({ timeout: 10000 });
  129 |   await link.waitFor({ state: 'visible' });
  130 |   await link.click({ force: true });
  131 | 
  132 | }
  133 | 
  134 | 
  135 | async clickFirstCarouselCard() {
  136 | 
  137 |   const carouselCard = this.page.locator("img.img[alt='img']").first();
  138 |   // Assertion - validate element is visible
  139 |   await expect(carouselCard).toBeVisible({ timeout: 10000 });
  140 |     // Optional assertion after click
  141 |   await expect(carouselCard).toBeVisible();
  142 | 
  143 | }
  144 | 
  145 |   async clickMyBingeListCTA() {
  146 |     await this.myBingeListButton.scrollIntoViewIfNeeded();
  147 |     await this.myBingeListButton.click({ force: true });
  148 |   }
  149 | 
  150 | 
  151 |   async expectAddToBingePromptVisible() {
  152 |     await this.expectTextVisible('To add this content to');
  153 |   }
  154 | 
  155 |   async clickIllDoItLater() {
  156 |     await this.clickByRole('button', { name: "I'll do it later" });
  157 |   }
  158 | 
  159 |   async clickSignIn() {
  160 |     await this.signInButton.click();
```