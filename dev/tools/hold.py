# 저장소 주인이 직접 넣고 관리하는 펫 그림. 어떤 도구도 읽어서 가공하거나 바꾸지 않는다
HOLD = ['cerulean_frill', 'cinder_frill', 'gold_frill', 'ruby_frill', 'fern_frill', 'ruby_cragdragon', 'jade_cragdragon',
        'silver_cragdragon', 'river_cragdragon', 'apricot_pig', 'spotted_pig', 'silver_pig', 'brownboar', 'goldboar',
        'greenboar', 'horned_boar', 'wyvern', 'mammoth']
# 이것들은 게임에 새 그림을 쓴다: 랩터 다섯(ext/pets/raptor_*, 2027-01-02 사용자, 할 일 0-27), 맘모스·보어·피그·와이번 아홉(ext/pets/mammoth_* boar_* pig_* wyvern_*, 2027-01-03, 할 일 0-113). 그래서 기본 목록(resource-pack.json)과 굽기(ext/baked)에는 들어가도 된다
# 주인이 넣은 원래 폴더(ext/pets/*_frill, mammoth, wyvern, *boar, *_pig)와 resource-pack.user.json 은 여전히 읽지도 바꾸지도 않는다. 기본 목록에서 그 줄을 빼면 원래 그림으로 돌아간다
NEWART = ['cerulean_frill', 'cinder_frill', 'gold_frill', 'ruby_frill', 'fern_frill',
          'mammoth', 'wyvern', 'brownboar', 'greenboar', 'goldboar', 'horned_boar', 'apricot_pig', 'spotted_pig', 'silver_pig']
