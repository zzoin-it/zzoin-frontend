import { LegalDocumentLayout, LegalSection } from "@/components/legal/LegalDocumentLayout";

const sections = [
  { id: "overview", title: "총칙" },
  { id: "items", title: "처리하는 개인정보" },
  { id: "retention", title: "보유 및 이용기간" },
  { id: "collection", title: "수집 방법" },
  { id: "third-party", title: "제3자 제공" },
  { id: "processors", title: "처리위탁 및 국외 이전" },
  { id: "destruction", title: "파기 절차 및 방법" },
  { id: "rights", title: "이용자의 권리" },
  { id: "storage", title: "자동 수집 및 브라우저 저장" },
  { id: "safety", title: "안전성 확보조치" },
  { id: "children", title: "만 14세 미만 이용자" },
  { id: "contact", title: "보호책임자 및 권익침해 구제" },
  { id: "changes", title: "방침의 변경" },
];

const cellClassName = "border-b border-grey3 px-4 py-3 align-top";
const headClassName = "border-b border-grey3 bg-grey1 px-4 py-3 text-left font-semibold text-grey9";

export default function PrivacyPage() {
  return (
    <LegalDocumentLayout
      title="개인정보 처리방침"
      description="Zzoin이 개인정보를 어떤 목적으로 처리하고 보호하는지 안내합니다."
      sections={sections}
    >
      <LegalSection id="overview" title="1. 총칙">
        <p>
          Zzoin 운영팀(이하 “운영팀”)은 「개인정보 보호법」 등 관계 법령을 준수하며, Zzoin 웹 및
          모바일 애플리케이션(이하 “서비스”) 이용자의 개인정보와 권익을 보호하기 위해 이 개인정보
          처리방침을 수립합니다.
        </p>
        <p>
          이 방침은 서비스가 직접 처리하는 정보에 적용됩니다. Google 또는 Kakao 등 외부 서비스에서
          직접 처리하는 정보에는 해당 사업자의 개인정보 처리방침이 함께 적용됩니다.
        </p>
      </LegalSection>

      <LegalSection id="items" title="2. 처리하는 개인정보의 항목과 목적">
        <div className="overflow-x-auto rounded-tag border border-grey3">
          <table className="w-full min-w-[720px] border-collapse text-[13px] md:text-[14px]">
            <thead>
              <tr>
                <th className={headClassName}>구분</th>
                <th className={headClassName}>처리 항목</th>
                <th className={headClassName}>이용 목적</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className={cellClassName}>회원가입·로그인</td>
                <td className={cellClassName}>
                  이메일, 닉네임, 암호화된 비밀번호, 로그인 제공자, 소셜 계정 식별자, 소셜 프로필
                  이미지
                </td>
                <td className={cellClassName}>
                  본인 식별, 계정 생성·연결, 로그인, 중복 가입 방지, 계정 복구
                </td>
              </tr>
              <tr>
                <td className={cellClassName}>대학 인증</td>
                <td className={cellClassName}>
                  대학 이메일, 학교 및 이메일 도메인, 인증 여부, 인증번호와 만료 시각
                </td>
                <td className={cellClassName}>재학생 여부 확인 및 인증 회원 기능 제공</td>
              </tr>
              <tr>
                <td className={cellClassName}>프로필</td>
                <td className={cellClassName}>
                  프로필 이미지, 직군, 기술 스택, 전공, 학년, 한 줄 소개
                </td>
                <td className={cellClassName}>프로필 제공과 프로젝트 팀원 탐색·매칭</td>
              </tr>
              <tr>
                <td className={cellClassName}>프로젝트·지원</td>
                <td className={cellClassName}>
                  프로젝트 내용과 이미지, 모집 역할, 지원 동기, 추가 질문과 답변, 지원·참여 상태
                </td>
                <td className={cellClassName}>프로젝트 모집, 지원자 검토, 참여 이력 관리</td>
              </tr>
              <tr>
                <td className={cellClassName}>커뮤니티·대화·후기</td>
                <td className={cellClassName}>
                  게시글, 이미지, 댓글, 대댓글, 채팅 메시지, 좋아요·저장 내역, 팀원 후기와 평점
                </td>
                <td className={cellClassName}>커뮤니티, 프로젝트 협업, 후기 및 신뢰도 기능 제공</td>
              </tr>
              <tr>
                <td className={cellClassName}>알림·앱</td>
                <td className={cellClassName}>
                  알림 내용과 읽음 여부, 알림 대상 주소, 기기 푸시 토큰, 운영체제
                </td>
                <td className={cellClassName}>실시간 알림과 모바일 푸시 제공</td>
              </tr>
              <tr>
                <td className={cellClassName}>자동 생성 정보</td>
                <td className={cellClassName}>
                  IP 주소, 접속 시각, 요청 기록, 브라우저·기기 정보, 오류 및 보안 기록
                </td>
                <td className={cellClassName}>
                  서비스 안정성 확보, 비정상 이용 방지, 오류 분석과 보안 대응
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          비밀번호와 이메일 인증번호는 원문을 확인할 수 없는 방식으로 암호화하여 저장합니다.
          프로젝트, 게시글, 댓글, 채팅 등 이용자가 직접 작성한 내용에 개인정보가 포함되지 않도록
          주의해 주세요.
        </p>
      </LegalSection>

      <LegalSection id="retention" title="3. 개인정보의 처리 및 보유기간">
        <div className="overflow-x-auto rounded-tag border border-grey3">
          <table className="w-full min-w-[680px] border-collapse text-[13px] md:text-[14px]">
            <thead>
              <tr>
                <th className={headClassName}>정보</th>
                <th className={headClassName}>보유기간</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className={cellClassName}>회원 계정 및 프로필</td>
                <td className={cellClassName}>
                  회원 탈퇴 시까지. 탈퇴 후 30일 동안 복구를 위해 보관하고, 복구 기간이 지나면
                  이메일·닉네임·소셜 식별자·프로필 정보를 익명화 또는 파기
                </td>
              </tr>
              <tr>
                <td className={cellClassName}>이메일 인증번호</td>
                <td className={cellClassName}>
                  발급 후 5분, 인증 완료 또는 허용된 실패 횟수 초과 시 즉시 삭제
                </td>
              </tr>
              <tr>
                <td className={cellClassName}>로그인 및 임시 인증 토큰</td>
                <td className={cellClassName}>각 토큰의 유효기간 또는 로그아웃·탈퇴 시까지</td>
              </tr>
              <tr>
                <td className={cellClassName}>모바일 푸시 토큰</td>
                <td className={cellClassName}>
                  알림 제공에 필요한 기간. 로그아웃·탈퇴 또는 유효하지 않은 토큰 확인 시 삭제
                </td>
              </tr>
              <tr>
                <td className={cellClassName}>프로젝트·게시물·댓글·채팅·후기</td>
                <td className={cellClassName}>
                  이용자가 삭제하거나 서비스 운영 목적이 종료될 때까지. 탈퇴 후에는 작성자를 식별할
                  수 없도록 익명화하여 서비스의 연속성과 다른 이용자의 정당한 권리를 위해 보존할 수
                  있음
                </td>
              </tr>
              <tr>
                <td className={cellClassName}>접속 및 보안 기록</td>
                <td className={cellClassName}>
                  보안 대응과 관계 법령 준수를 위해 필요한 기간. 법령상 별도 보존 의무가 있는 경우
                  해당 기간 동안 분리 보관
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </LegalSection>

      <LegalSection id="collection" title="4. 개인정보의 수집 방법">
        <ul className="list-disc space-y-2 pl-5">
          <li>회원가입, 로그인, 대학 인증, 프로필 작성 과정에서 이용자가 직접 입력</li>
          <li>프로젝트, 지원, 커뮤니티, 채팅, 후기 등 서비스 이용 과정에서 생성</li>
          <li>Google 또는 Kakao 소셜 로그인 시 이용자가 동의한 범위에서 제공받음</li>
          <li>웹·앱 접속과 API 이용 과정에서 자동 생성</li>
        </ul>
        <p>
          소셜 로그인으로 제공받는 항목은 이메일, 소셜 계정 식별자, 닉네임 및 프로필 이미지이며,
          제공자가 실제로 전달한 항목만 처리합니다.
        </p>
      </LegalSection>

      <LegalSection id="third-party" title="5. 개인정보의 제3자 제공">
        <p>
          운영팀은 이용자의 개인정보를 처리 목적 범위 안에서 이용하며, 원칙적으로 제3자에게 제공하지
          않습니다. 다음의 경우에만 예외적으로 제공할 수 있습니다.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>이용자가 사전에 별도로 동의한 경우</li>
          <li>법률에 특별한 규정이 있거나 법령상 의무를 이행하기 위해 필요한 경우</li>
          <li>급박한 생명·신체·재산상 이익을 보호하기 위해 필요한 경우</li>
        </ul>
        <p>
          프로젝트 지원 정보는 지원한 프로젝트의 운영자에게, 프로젝트 협업 정보는 해당 프로젝트
          참여자에게 서비스 제공에 필요한 범위에서 공개됩니다.
        </p>
      </LegalSection>

      <LegalSection id="processors" title="6. 개인정보 처리위탁 및 국외 이전">
        <p>서비스 제공을 위해 다음 외부 서비스를 이용합니다.</p>
        <div className="overflow-x-auto rounded-tag border border-grey3">
          <table className="w-full min-w-[820px] border-collapse text-[13px] md:text-[14px]">
            <thead>
              <tr>
                <th className={headClassName}>수탁자</th>
                <th className={headClassName}>업무</th>
                <th className={headClassName}>이전 항목</th>
                <th className={headClassName}>이전 국가·방법</th>
                <th className={headClassName}>보유기간</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className={cellClassName}>Google LLC</td>
                <td className={cellClassName}>Google 로그인, 이메일 발송, 모바일 푸시</td>
                <td className={cellClassName}>
                  이메일, 소셜 식별정보, 이메일 발송 내용, 기기 토큰, 알림 내용
                </td>
                <td className={cellClassName}>
                  미국 등 서비스 제공 지역, 기능 이용 시 암호화된 네트워크로 전송
                </td>
                <td className={cellClassName}>업무 목적 달성 또는 계약 종료 시까지</td>
              </tr>
              <tr>
                <td className={cellClassName}>Cloudflare, Inc.</td>
                <td className={cellClassName}>이미지 저장과 전송</td>
                <td className={cellClassName}>프로필·프로젝트·게시글 이미지</td>
                <td className={cellClassName}>
                  미국 등 서비스 제공 지역, 이미지 업로드 시 암호화된 네트워크로 전송
                </td>
                <td className={cellClassName}>이미지 삭제 또는 계약 종료 시까지</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          이용자는 선택 기능인 소셜 로그인, 프로필·게시물 이미지, 모바일 푸시를 사용하지 않는
          방식으로 해당 이전을 거부할 수 있습니다. 다만 이메일 인증과 같이 서비스 제공에 필수적인
          처리를 거부하면 관련 기능을 이용할 수 없습니다.
        </p>
        <p>
          Kakao 로그인 과정에서는 Kakao의 정책에 따라 정보가 처리되며, 이용자는 Kakao 계정 설정에서
          연결 상태를 관리할 수 있습니다.
        </p>
      </LegalSection>

      <LegalSection id="destruction" title="7. 개인정보의 파기 절차 및 방법">
        <p>
          보유기간이 지나거나 처리 목적이 달성된 개인정보는 지체 없이 파기합니다. 다른 법령에 따라
          보존해야 하는 정보는 별도로 분리하여 해당 목적으로만 이용합니다.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>전자 파일은 복구 또는 재생하기 어렵도록 안전하게 삭제</li>
          <li>데이터베이스 정보는 삭제하거나 개인을 식별할 수 없는 값으로 익명화</li>
          <li>업로드 이미지는 관리 중인 저장소에서 삭제</li>
          <li>종이 문서가 발생한 경우 분쇄 또는 소각</li>
        </ul>
      </LegalSection>

      <LegalSection id="rights" title="8. 이용자와 법정대리인의 권리 및 행사 방법">
        <p>
          이용자는 자신의 개인정보에 대해 열람, 정정, 삭제, 처리정지, 동의 철회 및 회원 탈퇴를
          요구할 수 있습니다. 프로필과 계정 정보는 서비스 안에서 직접 확인·수정할 수 있으며, 그 밖의
          요청은 아래 개인정보 보호 담당자에게 접수할 수 있습니다.
        </p>
        <p>
          운영팀은 본인 여부를 확인한 뒤 관계 법령이 정한 기간 안에 조치하고 결과를 안내합니다. 다른
          사람의 권리 침해, 법령상 보존 의무 등 정당한 사유가 있는 경우에는 요청의 전부 또는 일부가
          제한될 수 있으며 그 사유를 함께 안내합니다.
        </p>
      </LegalSection>

      <LegalSection id="storage" title="9. 자동 수집 정보와 브라우저 저장소">
        <p>
          서비스는 로그인 유지, 계정 복구, 테마 설정, 게시물 중복 조회 방지 등을 위해 브라우저의
          로컬 저장소와 세션 저장소를 사용합니다. 저장될 수 있는 값에는 접근·갱신 토큰, 임시 복구
          토큰, 테마 설정, 임의의 조회 식별자가 포함됩니다.
        </p>
        <p>
          이용자는 브라우저 설정에서 저장 정보를 삭제할 수 있으나, 로그인 상태가 해제되거나 일부
          편의 기능이 초기화될 수 있습니다. 서비스는 현재 맞춤형 광고를 위한 추적 쿠키를 사용하지
          않습니다.
        </p>
      </LegalSection>

      <LegalSection id="safety" title="10. 개인정보의 안전성 확보조치">
        <ul className="list-disc space-y-2 pl-5">
          <li>비밀번호와 인증번호의 단방향 암호화</li>
          <li>전송 구간 암호화와 인증 토큰 유효기간 설정</li>
          <li>로그인·이메일 인증 등 주요 요청의 횟수 제한</li>
          <li>접근 권한 최소화와 사용자·프로젝트별 권한 검사</li>
          <li>이미지 형식·크기 검증 및 관리되는 저장 주소만 허용</li>
          <li>탈퇴 시 활성 연결과 모바일 푸시 토큰 제거</li>
        </ul>
      </LegalSection>

      <LegalSection id="children" title="11. 만 14세 미만 아동의 개인정보">
        <p>
          서비스는 대학생과 예비 대학생을 대상으로 하며 만 14세 미만 아동의 가입을 허용하지
          않습니다. 만 14세 미만 아동의 정보가 법정대리인 동의 없이 처리된 사실을 알게 되면 확인 후
          지체 없이 해당 정보를 삭제합니다.
        </p>
      </LegalSection>

      <LegalSection id="contact" title="12. 개인정보 보호책임자 및 권익침해 구제">
        <div className="rounded-tag bg-grey1 p-4">
          <p className="font-semibold text-grey9">개인정보 보호 담당: Zzoin 운영팀</p>
          <p className="mt-1">
            이메일{" "}
            <a
              href="mailto:zzoin.it@gmail.com"
              className="font-medium text-primary underline underline-offset-4"
            >
              zzoin.it@gmail.com
            </a>
          </p>
        </div>
        <p>
          개인정보 침해와 관련한 상담이나 신고가 필요한 경우 개인정보침해신고센터(국번 없이 118),
          개인정보분쟁조정위원회, 대검찰청 또는 경찰청 등 관계 기관에 문의할 수 있습니다.
        </p>
      </LegalSection>

      <LegalSection id="changes" title="13. 개인정보 처리방침의 변경">
        <p>
          이 방침의 내용이 변경되는 경우 시행일 전에 서비스 공지사항 또는 별도 안내를 통해 알립니다.
          이용자의 권리에 중대한 영향을 주는 변경은 충분한 기간을 두고 알리고, 법령상 필요한 경우
          별도의 동의를 받습니다.
        </p>
        <p className="font-medium text-grey9">공고일 및 시행일: 2026년 8월 25일</p>
      </LegalSection>
    </LegalDocumentLayout>
  );
}
