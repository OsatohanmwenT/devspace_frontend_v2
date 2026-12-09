// Devy in his potion flask. It is an inline component, not an image, so he can
// bob in the liquid and the bubbles can rise and settle, each on its own beat
// (see flask-devy and flask-bubble in globals.css).
export function DevyInBottle({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1262 1246"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="flask-glass"
          x1="0"
          y1="0"
          x2="1"
          y2=".82"
          gradientUnits="objectBoundingBox"
        >
          <stop stopColor="#d8e4fc" />
          <stop offset="1" stopColor="#a6c9fb" />
        </linearGradient>
        <linearGradient
          id="flask-rim"
          x1="0"
          y1=".2"
          x2="1"
          y2="1"
          gradientUnits="objectBoundingBox"
        >
          <stop stopColor="#c0defc" />
          <stop offset="1" stopColor="#8cbefa" />
        </linearGradient>
        <radialGradient id="flask-potion" cx=".44" cy=".52" r=".75">
          <stop stopColor="#fd87cc" />
          <stop offset=".7" stopColor="#fa78c4" />
          <stop offset="1" stopColor="#fd6cbd" />
        </radialGradient>
        <linearGradient id="flask-fur" x1="0" y1="0" x2=".9" y2="1">
          <stop stopColor="#1a306d" />
          <stop offset=".6" stopColor="#172a68" />
          <stop offset="1" stopColor="#192e6a" />
        </linearGradient>
        <linearGradient id="flask-belly" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#aa9de9" />
          <stop offset=".58" stopColor="#a79aee" />
          <stop offset="1" stopColor="#ab9bef" />
        </linearGradient>
        <radialGradient id="flask-bubble-pink" cx=".36" cy=".3" r=".7">
          <stop stopColor="#ff42ac" />
          <stop offset=".72" stopColor="#fa2e9d" />
          <stop offset="1" stopColor="#ed329e" />
        </radialGradient>
        <path
          id="flask-bottle-shape"
          d="M448 167H810L807 298C806 351 814 366 851 393C933 452 994 519 1038 608C1070 671 1086 746 1082 821C1075 1044 887 1210 636 1211C389 1216 187 1050 173 823C162 641 265 497 402 394C438 367 452 351 451 304Z"
        />
        <clipPath id="flask-bottle-clip">
          <use href="#flask-bottle-shape" />
        </clipPath>
        <g id="flask-potion-bubble">
          <circle r="1" fill="url(#flask-bubble-pink)" />
          <path
            d="M-.91.39A1 1 0 0 0 .86.51"
            fill="none"
            stroke="#ffd6ed"
            strokeWidth=".052"
            strokeLinecap="round"
            opacity=".65"
          />
          <ellipse
            cx="-.28"
            cy="-.55"
            rx=".34"
            ry=".19"
            transform="rotate(-29 -.28 -.55)"
            fill="#fffdfd"
          />
          <ellipse
            cx="-.63"
            cy="-.18"
            rx=".14"
            ry=".13"
            fill="#ff9bd4"
            opacity=".73"
          />
          <ellipse
            cx=".39"
            cy=".55"
            rx=".24"
            ry=".115"
            transform="rotate(-42 .39 .55)"
            fill="#ff8acd"
            opacity=".7"
          />
        </g>
      </defs>
      <g>
        <use href="#flask-bottle-shape" fill="url(#flask-glass)" />
        <g clipPath="url(#flask-bottle-clip)">
          <path
            d="M760 179H813V311C812 352 822 369 855 393L890 428C843 430 800 410 777 372C760 344 760 327 760 297Z"
            fill="#8cbbf9"
            opacity=".6"
          />
          <path
            d="M441 416C498 337 594 337 666 388C732 435 805 456 856 429C997 500 1075 655 1074 811C1074 1036 881 1205 635 1205C378 1207 178 1046 179 812C174 641 285 496 441 416Z"
            fill="url(#flask-potion)"
          />
          <path
            d="M433 404C493 348 556 343 621 369C671 389 715 418 758 432C797 445 832 445 861 428C889 448 920 479 919 501C917 525 882 503 847 485C797 460 748 429 697 413C633 393 597 410 556 429C502 454 455 440 433 404Z"
            fill="#f52197"
          />
          <path
            d="M431 405C474 470 538 434 590 418C659 397 708 416 759 442C848 490 898 540 972 554L952 522C902 505 844 479 786 448C703 404 656 385 586 413C530 436 478 462 437 400Z"
            fill="#ff9dd6"
            opacity=".7"
          />
          <path
            d="M468 413C477 393 508 371 526 367C535 365 536 373 531 383C520 404 500 432 484 434C469 436 460 427 468 413Z"
            fill="#ff88cb"
          />
          <path
            d="M209 965C240 921 282 910 335 967C415 1040 509 1082 619 1081C753 1082 868 1031 948 969C984 940 1009 927 1050 933C997 1085 834 1189 635 1189C439 1190 293 1109 209 965Z"
            fill="#f6249a"
          />
          <path
            d="M215 782C219 930 284 1030 439 1110C586 1188 806 1177 963 1033C908 1119 801 1171 684 1184C464 1204 278 1098 222 985C188 917 180 862 190 801Z"
            fill="#ff5bb5"
            opacity=".46"
          />
          <path
            d="M467 178C466 247 469 307 461 340C451 378 427 393 389 424C279 512 209 621 194 730C166 942 294 1119 491 1170C683 1219 877 1163 983 1033C1093 899 1072 730 1030 631C993 547 924 471 851 416C807 384 794 366 792 322L792 176"
            fill="none"
            stroke="#b2dcfa"
            strokeWidth="31"
            opacity=".9"
          />
          <path
            d="M459 177C458 252 464 316 453 349C444 382 422 395 385 426C269 519 209 620 191 730C160 942 291 1126 491 1177C685 1227 879 1171 990 1038C1105 900 1078 729 1035 630C995 539 925 466 853 412C813 382 798 362 798 319L798 176"
            fill="none"
            stroke="#e2f1fd"
            strokeWidth="10"
          />
        </g>
        <use
          href="#flask-bottle-shape"
          fill="none"
          stroke="#389cf2"
          strokeWidth="11"
        />
      </g>
      <g fill="#fffeff">
        <ellipse
          cx="518"
          cy="247"
          rx="21"
          ry="50"
          transform="rotate(-2 518 247)"
        />
        <ellipse
          cx="520"
          cy="328"
          rx="16"
          ry="20"
          transform="rotate(-4 520 328)"
        />
        <ellipse
          cx="396"
          cy="492"
          rx="26"
          ry="61"
          transform="rotate(48 396 492)"
        />
        <path d="M310 548C328 538 343 547 344 563C346 589 326 628 310 670C282 740 277 790 257 790C239 791 232 768 233 738C234 673 260 589 310 548Z" />
        <ellipse cx="257" cy="832" rx="12" ry="14" />
        <ellipse
          cx="925"
          cy="1009"
          rx="12"
          ry="40"
          transform="rotate(45 925 1009)"
          fill="#ff86c9"
          opacity=".75"
        />
      </g>
      <g className="motion-safe:animate-flask-devy">
        <circle cx="468" cy="561" r="46" fill="#182c68" />
        <circle cx="468" cy="562" r="27" fill="#a497e6" />
        <circle cx="731" cy="515" r="46" fill="#182c68" />
        <circle cx="730" cy="516" r="28" fill="#a497e6" />
        <path
          d="M475 756C457 700 453 649 458 615C466 562 504 530 561 519C562 506 557 494 555 489C570 489 579 493 584 502C589 489 590 477 590 465C602 471 614 483 618 501C624 489 629 485 636 483L635 509C704 506 745 531 771 587C788 621 800 675 810 710C840 715 880 730 894 747C906 760 904 776 892 785C877 798 855 797 832 790C845 831 851 863 837 897C818 945 770 969 688 984C631 994 573 995 541 965C500 927 484 887 476 847C460 858 444 864 427 864C405 864 389 854 386 839C382 816 409 793 437 777Z"
          fill="url(#flask-fur)"
        />
        <path
          d="M570 969C550 941 549 908 562 873C585 808 656 771 724 777C778 779 814 809 821 859C829 913 808 944 763 962C717 983 628 989 570 979Z"
          fill="url(#flask-belly)"
        />
        <ellipse
          cx="582"
          cy="1000"
          rx="42"
          ry="22"
          transform="rotate(24 582 1000)"
          fill="#71340f"
        />
        <ellipse
          cx="823"
          cy="938"
          rx="43"
          ry="21"
          transform="rotate(-34 823 938)"
          fill="#743511"
        />
        <g>
          <path
            d="M521 663L603 646C609 675 596 699 571 705C545 712 528 694 521 663Z"
            fill="#fffefe"
          />
          <path
            d="M656 639L733 623C739 651 728 673 704 680C682 687 663 668 656 639Z"
            fill="#fffefe"
          />
          <path
            d="M550 657L602 646C605 665 597 680 582 684C566 687 554 674 550 657Z"
            fill="#8e8b88"
          />
          <path
            d="M677 635L715 627C720 647 713 660 700 663C689 664 680 652 677 635Z"
            fill="#8e8b88"
          />
          <path
            d="M565 654L595 648C599 659 593 669 585 672C576 675 568 667 565 654Z"
            fill="#211d1b"
          />
          <path
            d="M682 634L711 628C715 640 710 649 701 652C691 654 684 647 682 634Z"
            fill="#211d1b"
          />
          <path d="M514 617L597 604L602 631L519 645Z" fill="#050406" />
          <path d="M636 596L710 563L723 587L646 620Z" fill="#050406" />
        </g>
        <path
          d="M626 686C634 679 653 677 660 682C671 689 656 704 646 707C634 705 617 695 626 686Z"
          fill="#040609"
        />
        <path
          d="M647 704C647 722 640 733 623 733C616 733 611 730 608 726M645 718C656 729 680 725 687 708"
          fill="none"
          stroke="#090e20"
          strokeWidth="4.4"
          strokeLinecap="round"
        />
        <path
          d="M453 727C490 712 526 713 561 722M466 748C498 733 529 729 559 732M485 781C510 761 536 747 562 741M721 690C750 668 780 659 809 655M726 700C759 685 794 679 823 683M730 709C759 703 783 704 808 710"
          fill="none"
          stroke="#0a1838"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </g>
      <g>
        <g
          className="motion-safe:animate-flask-bubble"
          style={{ animationDelay: "-0.73s" }}
        >
          <use
            href="#flask-potion-bubble"
            transform="translate(723 226) scale(20)"
          />
        </g>
        <g
          className="motion-safe:animate-flask-bubble"
          style={{ animationDelay: "-1.46s" }}
        >
          <use
            href="#flask-potion-bubble"
            transform="translate(638 296) scale(47)"
          />
        </g>
        <g
          className="motion-safe:animate-flask-bubble"
          style={{ animationDelay: "-2.19s" }}
        >
          <use
            href="#flask-potion-bubble"
            transform="translate(703 350) scale(22)"
          />
        </g>
        <g
          className="motion-safe:animate-flask-bubble"
          style={{ animationDelay: "-2.92s" }}
        >
          <use
            href="#flask-potion-bubble"
            transform="translate(743 389) scale(14)"
          />
        </g>
        <circle cx="666" cy="450" r="13" fill="#fa3da3" />
        <ellipse cx="662" cy="444" rx="3" ry="2" fill="#fff9fc" />
        <g
          className="motion-safe:animate-flask-bubble"
          style={{ animationDelay: "-3.65s" }}
        >
          <use
            href="#flask-potion-bubble"
            transform="translate(378 608) scale(22)"
          />
        </g>
        <g
          className="motion-safe:animate-flask-bubble"
          style={{ animationDelay: "-0.38s" }}
        >
          <use
            href="#flask-potion-bubble"
            transform="translate(427 655) scale(11)"
          />
        </g>
        <g
          className="motion-safe:animate-flask-bubble"
          style={{ animationDelay: "-1.11s" }}
        >
          <use
            href="#flask-potion-bubble"
            transform="translate(371 733) scale(50)"
          />
        </g>
        <g
          className="motion-safe:animate-flask-bubble"
          style={{ animationDelay: "-1.84s" }}
        >
          <use
            href="#flask-potion-bubble"
            transform="translate(856 593) scale(50)"
          />
        </g>
        <g
          className="motion-safe:animate-flask-bubble"
          style={{ animationDelay: "-2.57s" }}
        >
          <use
            href="#flask-potion-bubble"
            transform="translate(910 679) scale(20)"
          />
        </g>
        <g
          className="motion-safe:animate-flask-bubble"
          style={{ animationDelay: "-3.30s" }}
        >
          <use
            href="#flask-potion-bubble"
            transform="translate(985 748) scale(15)"
          />
        </g>
        <g
          className="motion-safe:animate-flask-bubble"
          style={{ animationDelay: "-0.03s" }}
        >
          <use
            href="#flask-potion-bubble"
            transform="translate(555 807) scale(29)"
          />
        </g>
        <g
          className="motion-safe:animate-flask-bubble"
          style={{ animationDelay: "-0.76s" }}
        >
          <use
            href="#flask-potion-bubble"
            transform="translate(296 833) scale(12)"
          />
        </g>
        <g
          className="motion-safe:animate-flask-bubble"
          style={{ animationDelay: "-1.49s" }}
        >
          <use
            href="#flask-potion-bubble"
            transform="translate(521 882) scale(13)"
          />
        </g>
        <g
          className="motion-safe:animate-flask-bubble"
          style={{ animationDelay: "-2.22s" }}
        >
          <use
            href="#flask-potion-bubble"
            transform="translate(350 888) scale(21)"
          />
        </g>
        <g
          className="motion-safe:animate-flask-bubble"
          style={{ animationDelay: "-2.95s" }}
        >
          <use
            href="#flask-potion-bubble"
            transform="translate(919 852) scale(40)"
          />
        </g>
        <g
          className="motion-safe:animate-flask-bubble"
          style={{ animationDelay: "-3.68s" }}
        >
          <use
            href="#flask-potion-bubble"
            transform="translate(938 924) scale(13)"
          />
        </g>
        <g
          className="motion-safe:animate-flask-bubble"
          style={{ animationDelay: "-0.41s" }}
        >
          <use
            href="#flask-potion-bubble"
            transform="translate(432 949) scale(50)"
          />
        </g>
        <g
          className="motion-safe:animate-flask-bubble"
          style={{ animationDelay: "-1.14s" }}
        >
          <use
            href="#flask-potion-bubble"
            transform="translate(497 1011) scale(18)"
          />
        </g>
        <g
          className="motion-safe:animate-flask-bubble"
          style={{ animationDelay: "-1.87s" }}
        >
          <use
            href="#flask-potion-bubble"
            transform="translate(573 1039) scale(11)"
          />
        </g>
        <g
          className="motion-safe:animate-flask-bubble"
          style={{ animationDelay: "-2.60s" }}
        >
          <use
            href="#flask-potion-bubble"
            transform="translate(667 1051) scale(12)"
          />
        </g>
        <g
          className="motion-safe:animate-flask-bubble"
          style={{ animationDelay: "-3.33s" }}
        >
          <use
            href="#flask-potion-bubble"
            transform="translate(746 1039) scale(52)"
          />
        </g>
        <circle cx="735" cy="1039" r="6.5" fill="#fff7fc" />
        <g
          className="motion-safe:animate-flask-bubble"
          style={{ animationDelay: "-0.06s" }}
        >
          <use
            href="#flask-potion-bubble"
            transform="translate(838 993) scale(12)"
          />
        </g>
        <g
          className="motion-safe:animate-flask-bubble"
          style={{ animationDelay: "-0.79s" }}
        >
          <use
            href="#flask-potion-bubble"
            transform="translate(452 1068) scale(22)"
            opacity=".55"
          />
        </g>
        <g
          className="motion-safe:animate-flask-bubble"
          style={{ animationDelay: "-1.52s" }}
        >
          <use
            href="#flask-potion-bubble"
            transform="translate(505 1087) scale(13)"
            opacity=".75"
          />
        </g>
        <circle cx="539" cy="1116" r="13" fill="#f84ca7" />
        <g
          className="motion-safe:animate-flask-bubble"
          style={{ animationDelay: "-2.25s" }}
        >
          <use
            href="#flask-potion-bubble"
            transform="translate(698 1103) scale(19)"
            opacity=".65"
          />
        </g>
        <g
          className="motion-safe:animate-flask-bubble"
          style={{ animationDelay: "-2.98s" }}
        >
          <use
            href="#flask-potion-bubble"
            transform="translate(615 1123) scale(11)"
            opacity=".68"
          />
        </g>
      </g>
      <g>
        <path
          d="M399 121C408 78 485 58 628 55C766 55 842 78 857 118C873 164 822 178 626 178C448 180 391 161 399 121Z"
          fill="url(#flask-rim)"
          stroke="#389df5"
          strokeWidth="12"
        />
        <path
          d="M427 118C437 82 510 68 627 68C755 67 824 87 834 119C851 158 804 168 626 168C457 169 415 153 427 118Z"
          fill="none"
          stroke="#d2e9ff"
          strokeWidth="13"
        />
        <path
          d="M459 93C495 78 557 74 627 74C707 73 767 77 801 92C780 101 704 106 625 106C551 106 487 103 459 93Z"
          fill="#71b7fc"
        />
        <path
          d="M451 93C481 77 544 70 626 70C710 69 780 76 811 92C799 109 710 112 626 111C538 111 468 105 451 93Z"
          fill="none"
          stroke="#edf7ff"
          strokeWidth="10"
        />
        <ellipse
          cx="476"
          cy="120"
          rx="36"
          ry="16"
          transform="rotate(7 476 120)"
          fill="#fff"
        />
        <path
          d="M805 135C818 127 816 115 822 121C836 133 816 148 798 149C789 149 791 142 805 135Z"
          fill="#c7e5ff"
        />
      </g>
    </svg>
  );
}
