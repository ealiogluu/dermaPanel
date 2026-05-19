# DermaPanel 🩺

**Yapay Zeka Destekli Dermatoloji Triaj ve Hasta Takip Sistemi**

DermaPanel, dermatoloji polikliniklerindeki yoğun iş yükünü azaltmak ve hekimlere yapay zeka destekli karar desteği sunmak amacıyla geliştirilmiş bütünleşik bir klinik platformdur. Base41 Hackathon kapsamında 48 saatte geliştirilmiştir.

---

## 🚀 Proje Hakkında

Türkiye'de bir dermatoloji hekimi günde 80-100 hastaya bakmaktadır; muayene başına düşen süre ortalama 5 dakikaya kadar gerilemektedir. DermaPanel bu soruna üç temel bileşenle çözüm sunar:

- **NovaVision + YOLOv8** ile gerçek zamanlı deri lezyon tespiti ve sınıflandırması
- **puq.ai** entegrasyonu ile yapay zeka destekli klinik karar asistanı
- **React** tabanlı interaktif hasta dashboard'u

---

## 🧠 Özellikler

| Özellik | Açıklama |
|---|---|
| Deri Lezyon Tespiti | YOLOv8 modeli ile 9 farklı hastalık sınıfı, %86 Top-1 doğruluk |
| AI Karar Asistanı | puq.ai workflow üzerinden LLM tabanlı klinik öneri üretimi |
| Hasta Dashboard'u | Recharts ile görselleştirilmiş geçmiş, trend analizi ve risk skorlaması |
| Gerçek Zamanlı Veri | Supabase (PostgreSQL) ile güvenli hasta verisi yönetimi |

---

## 🏗️ Teknik Mimari

```
Frontend (React 19 + Vite + Tailwind CSS)
    │
    ▼
Backend (Python 3.13 + FastAPI)
    │
    ├──► Supabase (PostgreSQL) — Hasta verisi
    ├──► NovaVision API — YOLO görüntü analizi
    └──► puq.ai — AI karar destek workflow
```

### Teknoloji Yığını

| Katman | Teknoloji |
|---|---|
| Frontend | React 19, Vite, Tailwind CSS v4, Recharts, Lucide React |
| Backend | Python 3.13, FastAPI, Uvicorn, httpx |
| Veritabanı | Supabase (PostgreSQL) |
| AI Görüntü Analizi | NovaVision API (YOLOv8n-cls) |
| AI Karar Destek | puq.ai Workflow |
| Model Eğitimi | YOLOv8n-cls, 10 sınıf, 5013 görsel |

---

## 📊 Model Performansı

| Metrik | Değer |
|---|---|
| Top-1 Accuracy | %85.98 |
| Top-5 Accuracy | %99.90 |
| Macro F1-Score | %79.78 |
| Weighted F1-Score | %85.93 |

**Desteklenen Hastalık Sınıfları:**
- Eczema
- Melanoma
- Atopic Dermatitis
- Basal Cell Carcinoma (BCC)
- Melanocytic Nevi (NV)
- Benign Keratosis-like Lesions (BKL)
- Psoriasis & Lichen Planus
- Seborrheic Keratoses & Benign Tumors
- Tinea Ringworm & Fungal Infections

---

## ⚙️ Kurulum

### Gereksinimler

- Node.js 18+
- Python 3.13+
- Docker (NovaVision CLI için)

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

## 📄 

Bu proje hackathon kapsamında geliştirilmiştir.
