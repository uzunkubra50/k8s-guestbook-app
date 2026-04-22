# Kubernetes Guestbook App (v2)

Bu proje, Kubernetes ortamında çalışan, Node.js ve Redis tabanlı fonksiyonel bir Ziyaretçi Defteri (Guestbook) uygulamasıdır. Statik bir web sayfasından, veri kalıcılığı olan mikroservis mimarisine sahip bir uygulamaya dönüştürülmüştür.

## 🚀 Özellikler

- **Node.js Backend:** HTTP sunucusu ve Redis entegrasyonu.
- **Redis Database:** Mesajların kalıcı olarak saklandığı veritabanı.
- **Modern UI:** Temiz ve responsive (duyarlı) kullanıcı arayüzü.
- **Kubernetes Native:** Deployment, Service ve Config yapılandırmaları hazır.

## 🛠️ Teknolojiler

- **Backend:** Node.js
- **Frontend:** HTML5, CSS3, JavaScript (Vanilla)
- **Database:** Redis
- **Orchestration:** Kubernetes (K8s)

## 📦 Kurulum ve Çalıştırma

### 1. Ön Koşullar
- Çalışan bir Kubernetes kümesi (minikube, kind, Docker Desktop veya bulut sağlayıcı).
- `kubectl` komut satırı aracı.

### 2. Uygulamayı Dağıtma
Tüm Kubernetes bileşenlerini tek bir komutla ayağa kaldırın:

```bash
kubectl apply -f kubernetes/
```

### 3. Uygulamaya Erişme
Servis bilgilerini kontrol edin:
```bash
kubectl get service myapp-service
```
Eğer yerel bir küme (minikube vb.) kullanıyorsanız şu komutla arayüzü açabilirsiniz:
```bash
minikube service myapp-service
```

## 📂 Proje Yapısı

- `src/`: Uygulama kaynak kodları (Node.js & Frontend).
- `kubernetes/`: K8s dağıtım (manifest) dosyaları.
  - `deployment.yml`: Ana uygulama pod yapılandırması.
  - `service.yaml`: Uygulama servis tanımı.
  - `redis-deployment.yaml`: Veritabanı pod yapılandırması.
  - `redis-service.yaml`: Veritabanı servis tanımı.

## 📝 Lisans
Bu proje [Apache License 2.0](LICENSE) ile lisanslanmıştır.