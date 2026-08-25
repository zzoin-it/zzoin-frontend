import { useLocation } from "react-router";
import { Seo, SITE_URL } from "@/components/common/Seo";

const descriptions = {
  home: "학교의 경계를 넘어 함께할 대학생 사이드 프로젝트 팀원을 찾고, 프로젝트를 모집하고 협업해보세요.",
  projects:
    "기획, 디자인, 개발, 마케팅 등 다양한 직군의 대학생 사이드 프로젝트를 찾고 함께할 팀원을 만나보세요.",
  community: "대학생 프로젝트 경험과 정보, 고민을 자유롭게 나누는 Zzoin 커뮤니티입니다.",
  private: "Zzoin 회원 전용 페이지입니다.",
};

const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Zzoin",
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/logo.svg`,
      sameAs: ["https://github.com/zzoin-me"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "Zzoin",
      inLanguage: "ko-KR",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

interface StaticSeo {
  title: string;
  description: string;
  canonicalPath?: string;
  noIndex?: boolean;
  jsonLd?: Record<string, unknown>;
}

const publicRoutes: Record<string, StaticSeo> = {
  "/": {
    title: "Zzoin",
    description: descriptions.home,
    canonicalPath: "/",
    jsonLd: homeJsonLd,
  },
  "/projects": {
    title: "프로젝트 찾기 | Zzoin",
    description: descriptions.projects,
    canonicalPath: "/projects",
  },
  "/privacy": {
    title: "개인정보 처리방침 | Zzoin",
    description: "Zzoin 개인정보 처리방침과 이용자의 권리 및 보호 기준을 확인하세요.",
    canonicalPath: "/privacy",
  },
  "/tos": {
    title: "서비스 이용약관 | Zzoin",
    description: "Zzoin 서비스 이용에 적용되는 권리, 의무 및 운영 기준을 확인하세요.",
    canonicalPath: "/tos",
  },
};

const privateRoutes: Record<string, Omit<StaticSeo, "noIndex">> = {
  "/projects/create": {
    title: "프로젝트 등록 | Zzoin",
    description: descriptions.private,
  },
  "/community": {
    title: "커뮤니티 | Zzoin",
    description: descriptions.community,
  },
  "/community/all": {
    title: "전체 게시글 | Zzoin 커뮤니티",
    description: descriptions.community,
  },
  "/community/popular": {
    title: "인기 게시글 | Zzoin 커뮤니티",
    description: descriptions.community,
  },
  "/community/mine": {
    title: "내가 쓴 글 | Zzoin 커뮤니티",
    description: descriptions.private,
  },
  "/community/comments": {
    title: "댓글 단 글 | Zzoin 커뮤니티",
    description: descriptions.private,
  },
  "/community/likes": {
    title: "좋아요한 글 | Zzoin 커뮤니티",
    description: descriptions.private,
  },
  "/community/saved": {
    title: "저장한 글 | Zzoin 커뮤니티",
    description: descriptions.private,
  },
  "/community/new": {
    title: "커뮤니티 글쓰기 | Zzoin",
    description: descriptions.private,
  },
  "/login": { title: "로그인 | Zzoin", description: descriptions.private },
  "/signup": { title: "회원가입 | Zzoin", description: descriptions.private },
  "/link-account": { title: "계정 연결 | Zzoin", description: descriptions.private },
  "/social-signup": { title: "소셜 회원가입 | Zzoin", description: descriptions.private },
  "/account-recovery": { title: "계정 복구 | Zzoin", description: descriptions.private },
  "/onboarding": { title: "프로필 설정 | Zzoin", description: descriptions.private },
};

function getPrivateSeo(pathname: string): Omit<StaticSeo, "noIndex"> | null {
  const exact = privateRoutes[pathname];
  if (exact) return exact;

  if (/^\/projects\/[^/]+\/manage$/.test(pathname)) {
    return { title: "프로젝트 관리 | Zzoin", description: descriptions.private };
  }
  if (/^\/projects\/[^/]+\/chat$/.test(pathname)) {
    return { title: "프로젝트 대화 | Zzoin", description: descriptions.private };
  }
  if (/^\/community\/[^/]+\/edit$/.test(pathname)) {
    return { title: "게시글 수정 | Zzoin 커뮤니티", description: descriptions.private };
  }
  if (pathname === "/mypage" || pathname.startsWith("/mypage/")) {
    return { title: "마이페이지 | Zzoin", description: descriptions.private };
  }

  return null;
}

export function RouteSeo() {
  const { pathname } = useLocation();
  const publicSeo = publicRoutes[pathname];

  if (publicSeo) return <Seo {...publicSeo} />;

  const privateSeo = getPrivateSeo(pathname);
  if (privateSeo) return <Seo {...privateSeo} noIndex />;

  if (/^\/projects\/[^/]+$/.test(pathname) || /^\/community\/[^/]+$/.test(pathname)) {
    return null;
  }

  return null;
}
