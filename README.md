# MeetupDay Server

NestJS 백엔드 서버 for MeetupDay 플랫폼

## 기술 스택

- **NestJS** - Node.js 프레임워크
- **TypeORM** - ORM
- **MySQL** - 데이터베이스
- **JWT** - 인증
- **Passport** - 인증 전략
- **bcryptjs** - 비밀번호 해싱

## 프로젝트 구조

```
src/
├── entities/          # TypeORM 엔티티 (데이터베이스 모델)
├── auth/             # 인증 모듈 (JWT, Guards)
├── companies/        # 회사 관리 모듈
├── tags/             # 태그 관리 모듈
├── meetup-requests/  # 미팅 요청 모듈
├── subscriptions/    # 구독 관리 모듈
├── payments/         # 결제 관리 모듈
├── reports/          # 신고 관리 모듈
├── common/           # 공통 유틸리티
└── main.ts           # 애플리케이션 진입점
```

## 데이터베이스 스키마

프로젝트는 다음 테이블을 포함합니다:

- `companies` - 회사 정보
- `company_profiles` - 회사 프로필
- `tags` - 태그 (산업, 기술, 지역, 관심사)
- `company_tags` - 회사-태그 연결
- `meetup_requests` - 미팅 요청
- `meetup_dates` - 미팅 날짜 후보
- `subscriptions` - 구독 정보
- `payments` - 결제 정보
- `reports` - 신고 정보

## 설치 및 실행

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경 변수 설정

`.env` 파일을 생성하고 다음 내용을 추가하세요:

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=your_password
DB_DATABASE=meetupday

# JWT Configuration
JWT_SECRET=your-secret-key-change-this-in-production
JWT_EXPIRES_IN=24h

# Application
NODE_ENV=development
PORT=3001
FRONTEND_URL=http://localhost:3000
```

### 3. 데이터베이스 생성

MySQL에서 데이터베이스를 생성하세요:

```sql
CREATE DATABASE meetupday;
```

### 4. 애플리케이션 실행

개발 모드:
```bash
npm run start:dev
```

프로덕션 빌드:
```bash
npm run build
npm run start:prod
```

## API 엔드포인트

### 인증 (Auth)

- `POST /auth/register` - 회원가입
- `POST /auth/login` - 로그인
- `GET /auth/profile` - 프로필 조회 (인증 필요)

### 회사 (Companies)

- `GET /companies` - 모든 회사 조회
- `GET /companies/:id` - 특정 회사 조회
- `POST /companies` - 회사 생성
- `PATCH /companies/:id` - 회사 정보 수정 (인증 필요)
- `POST /companies/:id/profile` - 회사 프로필 생성 (인증 필요)
- `PATCH /companies/:id/profile` - 회사 프로필 수정 (인증 필요)

### 태그 (Tags)

- `GET /tags` - 모든 태그 조회
- `GET /tags?type=INDUSTRY` - 타입별 태그 조회
- `POST /tags` - 태그 생성
- `POST /tags/companies/:companyId/tags/:tagId` - 회사에 태그 추가
- `GET /tags/companies/:companyId` - 회사의 태그 조회

### 미팅 요청 (Meetup Requests)

- `POST /meetup-requests` - 미팅 요청 생성 (인증 필요)
- `GET /meetup-requests` - 내 미팅 요청 조회 (인증 필요)
- `GET /meetup-requests/:id` - 특정 미팅 요청 조회 (인증 필요)
- `POST /meetup-requests/:id/accept` - 미팅 요청 수락 (인증 필요)
- `POST /meetup-requests/:id/reject` - 미팅 요청 거절 (인증 필요)
- `POST /meetup-requests/:id/cancel` - 미팅 요청 취소 (인증 필요)

### 구독 (Subscriptions)

- `POST /subscriptions` - 구독 생성 (인증 필요)
- `GET /subscriptions/my` - 내 구독 조회 (인증 필요)
- `GET /subscriptions/my/active` - 활성 구독 조회 (인증 필요)

### 결제 (Payments)

- `POST /payments` - 결제 생성 (인증 필요)
- `GET /payments/my` - 내 결제 내역 조회 (인증 필요)

### 신고 (Reports)

- `POST /reports` - 신고 생성 (인증 필요)
- `GET /reports` - 모든 신고 조회 (인증 필요)
- `PATCH /reports/:id/status` - 신고 상태 업데이트 (인증 필요)

## 인증

대부분의 엔드포인트는 JWT 인증이 필요합니다. 로그인 후 받은 `access_token`을 `Authorization` 헤더에 포함하세요:

```
Authorization: Bearer <access_token>
```

## 개발

### 코드 포맷팅

```bash
npm run format
```

### 린팅

```bash
npm run lint
```

### 테스트

```bash
npm run test
```

## 라이선스

UNLICENSED
