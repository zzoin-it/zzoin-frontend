import { House, Search } from "lucide-react";
import { Link } from "react-router";
import { Seo } from "@/components/common/Seo";

export default function NotFoundPage() {
  return (
    <>
      <Seo
        title="페이지를 찾을 수 없습니다 | Zzoin"
        description="요청하신 페이지를 찾을 수 없습니다. 주소를 확인하거나 Zzoin 홈과 프로젝트 목록을 이용해주세요."
        noIndex
      />

      <div className="mx-auto flex min-h-[65dvh] w-full max-w-[1440px] items-center justify-center px-5 py-12 md:px-8 lg:px-[120px] lg:py-16">
        <section
          className="relative w-full max-w-[680px] overflow-hidden rounded-card border border-grey3 bg-bg-elevated px-6 py-12 text-center shadow-sm md:px-12 md:py-16"
          aria-labelledby="not-found-title"
        >
          <div
            aria-hidden
            className="absolute -top-20 -right-20 h-52 w-52 rounded-full bg-primary-light opacity-70 blur-3xl"
          />
          <div
            aria-hidden
            className="absolute -bottom-24 -left-20 h-56 w-56 rounded-full bg-primary-light opacity-50 blur-3xl"
          />

          <div className="relative flex flex-col items-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-primary bg-primary-light text-primary md:h-18 md:w-18">
              <Search className="h-7 w-7 md:h-8 md:w-8" aria-hidden />
            </div>

            <p className="mt-6 font-black tracking-[-0.04em] text-[54px] leading-none text-primary md:text-[72px]">
              404
            </p>
            <h1
              id="not-found-title"
              className="mt-4 font-bold tracking-[-0.02em] text-[24px] text-grey9 md:text-[30px]"
            >
              페이지를 찾을 수 없어요
            </h1>
            <p className="mt-3 max-w-[430px] font-regular leading-6 text-[14px] text-grey7 md:text-[15px]">
              요청하신 페이지가 이동 또는 삭제되었을 수 있어요.
            </p>

            <div className="mt-8 flex w-full max-w-[420px] flex-col gap-3 sm:flex-row">
              <Link
                to="/"
                className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-tag bg-primary px-5 font-bold text-[15px] text-white transition-opacity hover:opacity-90"
              >
                <House className="h-4.5 w-4.5" aria-hidden />
                홈으로 돌아가기
              </Link>
              <Link
                to="/projects"
                className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-tag border border-grey4 bg-bg px-5 font-bold text-[15px] text-grey9 transition-colors hover:bg-grey1"
              >
                <Search className="h-4.5 w-4.5" aria-hidden />
                프로젝트 둘러보기
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
