---
title: "Home Lab #2: Sanal makinede neler var?"
date: "2026-11-29"
description: "Bir model indirmeden önce sanal makinenin işlemcisine, belleğine ve diskine bakıyorum; hangi modelin sığacağı buna bağlı."
category: "Home Lab"
tags: ["Ubuntu", "LLM", "Linux"]
series: "Home Lab"
part: 2
language: "tr"
draft: true
---

<!-- Bu bölüm, serinin ve kod görünümünün nasıl durduğunu görmen için bir taslak. Kendi sonuçlarınla doldur ya da tamamen değiştir. -->

Bir modelin çalışabilmesi için ağırlıklarının belleğe sığması gerekiyor. Bu yüzden bir şey indirmeden önce sanal makinenin elinde ne olduğuna bakacağım.

## Bakacağım komutlar

```bash
lsb_release -a   # Ubuntu sürümü
nproc            # sanal makineye verilen çekirdek sayısı
free -h          # toplam ve boş bellek
df -h /          # diskte kalan yer
```

## Sonuçlar

| Kaynak | Değer |
| --- | --- |
| Ubuntu | — |
| Çekirdek | — |
| Bellek | — |
| Boş disk | — |

<!-- Komutların çıktısını buraya yaz. -->

## Sıradaki adım

- [x] Kaynakları kontrol etmek
- [ ] Belleğe sığacak bir model seçmek
